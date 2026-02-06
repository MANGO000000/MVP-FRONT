/**
 * GitHub Repository Loader
 * Fetches 3D model files from GitHub repository
 */

const GITHUB_REPO = 'MANGO000000/MVP-Hackathon';
const GITHUB_BRANCH = 'main';
const GITHUB_RAW_BASE = `https://raw.githubusercontent.com/${GITHUB_REPO}/${GITHUB_BRANCH}`;

interface GitHubFile {
  name: string;
  path: string;
  sha: string;
  size: number;
  url: string;
  html_url: string;
  git_url: string;
  download_url: string;
  type: string;
}

/**
 * GitHub API로 특정 경로의 파일 목록 가져오기
 */
export async function fetchGitHubDirectory(path: string = ''): Promise<GitHubFile[]> {
  try {
    const apiUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/${path}`;
    const response = await fetch(apiUrl, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Failed to fetch GitHub directory:', error);
    return [];
  }
}

/**
 * GitHub에서 3D 모델 파일 다운로드
 */
export async function fetchGitHubFile(path: string): Promise<string | ArrayBuffer | null> {
  try {
    const downloadUrl = `${GITHUB_RAW_BASE}/${path}`;
    const response = await fetch(downloadUrl);

    if (!response.ok) {
      throw new Error(`Failed to fetch file: ${response.status} ${response.statusText}`);
    }

    // 파일 확장자에 따라 적절한 형식으로 반환
    const extension = path.split('.').pop()?.toLowerCase();
    
    if (extension === 'obj' || extension === 'mtl' || extension === 'txt') {
      return await response.text();
    } else if (extension === 'stl' || extension === 'step' || extension === 'stp' || extension === 'glb' || extension === 'gltf') {
      return await response.arrayBuffer();
    } else {
      return await response.text();
    }
  } catch (error) {
    console.error('Failed to fetch GitHub file:', error);
    return null;
  }
}

/**
 * GLB 파일을 Blob URL로 변환
 */
export async function fetchGLBAsBlob(path: string): Promise<string | null> {
  try {
    const downloadUrl = `${GITHUB_RAW_BASE}/${path}`;
    console.log(`🌐 Fetching from: ${downloadUrl}`);
    
    const response = await fetch(downloadUrl);

    if (!response.ok) {
      console.error(`❌ HTTP ${response.status}: ${response.statusText}`);
      throw new Error(`Failed to fetch GLB: ${response.status} ${response.statusText}`);
    }

    const blob = await response.blob();
    console.log(`✅ Downloaded ${blob.size} bytes`);
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error('Failed to fetch GLB file:', error);
    return null;
  }
}

/**
 * 레포지토리에서 3D 모델 파일들 검색
 */
export async function findModelFiles(directory: string = ''): Promise<GitHubFile[]> {
  try {
    const files = await fetchGitHubDirectory(directory);
    const modelFiles = files.filter(file => {
      const ext = file.name.split('.').pop()?.toLowerCase();
      return ext && ['obj', 'stl', 'step', 'stp', 'iges', 'igs', 'gltf', 'glb'].includes(ext);
    });
    return modelFiles;
  } catch (error) {
    console.error('Failed to find model files:', error);
    return [];
  }
}

/**
 * 특정 모델의 파일 경로 매핑
 * GitHub 위젯에서 확인된 실제 경로를 사용합니다
 */
export const MODEL_PATHS: Record<string, string> = {
  'base-gear': 'BaseGear.glb',
  'base-mounting-bracket': 'BaseMountingbracket.glb',
  'base-plate': 'BasePlate.glb',
  'gear-link-1': 'Gearlink1.glb',
  'gear-link-2': 'Gearlink2.glb',
  'gripper': 'Gripper.glb',
  'link': 'Link.glb',
  'pin': 'Pin.glb',
};

/**
 * 동적으로 실제 파일 경로 찾기
 * API rate limit을 피하기 위해 정적 매핑을 우선 사용합니다
 */
export async function findActualModelPath(modelId: string): Promise<string | null> {
  try {
    // 정적 매핑 우선 사용 (API 호출 없음)
    const staticPath = MODEL_PATHS[modelId];
    if (staticPath) {
      console.log(`📋 Using static path mapping: ${staticPath}`);
      return staticPath;
    }

    // 정적 매핑에 없는 경우 fallback
    console.warn(`⚠️ No static mapping found for: ${modelId}`);
    
    // 일반적인 파일명 패턴 시도
    const possiblePaths = [
      `${modelId}.glb`,
      `${modelId.replace(/-/g, '')}.glb`,
      `models/${modelId}.glb`,
      `3d-models/${modelId}.glb`,
    ];

    for (const path of possiblePaths) {
      const testUrl = `${GITHUB_RAW_BASE}/${path}`;
      try {
        const response = await fetch(testUrl, { method: 'HEAD' });
        if (response.ok) {
          console.log(`✅ Found model at: ${path}`);
          return path;
        }
      } catch (e) {
        // 계속 시도
      }
    }
    
    return null;
  } catch (error) {
    console.error('Failed to find model path:', error);
    return null;
  }
}

/**
 * GitHub 레포지토리 상태 확인
 */
export async function checkGitHubConnection(): Promise<{
  connected: boolean;
  message: string;
}> {
  try {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      },
    });

    if (response.status === 404) {
      return {
        connected: false,
        message: '레지토리를 찾을 수 없습니다. Private 레포지토리인 경우 Public으로 변경해주세요.',
      };
    }

    if (!response.ok) {
      return {
        connected: false,
        message: `GitHub API 오류: ${response.status} ${response.statusText}`,
      };
    }

    const data = await response.json();
    
    return {
      connected: true,
      message: `✅ 연결 성공: ${data.full_name} (${data.visibility})`,
    };
  } catch (error) {
    return {
      connected: false,
      message: `네트워크 오류: ${error instanceof Error ? error.message : '알 수 없는 오류'}`,
    };
  }
}

/**
 * 레포지토리의 모든 3D 모델 파일 스캔
 */
export async function scanRepositoryForModels(rootPath: string = ''): Promise<{
  path: string;
  name: string;
  size: number;
  downloadUrl: string;
}[]> {
  const models: {
    path: string;
    name: string;
    size: number;
    downloadUrl: string;
  }[] = [];

  async function scanDirectory(path: string) {
    const files = await fetchGitHubDirectory(path);
    
    for (const file of files) {
      if (file.type === 'dir') {
        // 재귀적으로 하위 디렉토리 스캔
        await scanDirectory(file.path);
      } else {
        // 3D 모델 파일인지 확인
        const ext = file.name.split('.').pop()?.toLowerCase();
        if (ext && ['obj', 'stl', 'step', 'stp', 'iges', 'igs', 'gltf', 'glb'].includes(ext)) {
          models.push({
            path: file.path,
            name: file.name,
            size: file.size,
            downloadUrl: file.download_url,
          });
        }
      }
    }
  }

  await scanDirectory(rootPath);
  return models;
}