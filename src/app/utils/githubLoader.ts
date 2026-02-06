// GitHub API를 사용하여 레포지토리에서 파일 목록을 가져오는 유틸리티

export interface GitHubFile {
  name: string;
  path: string;
  type: 'file' | 'dir';
  download_url: string | null;
  size: number;
}

export interface Model3DFile {
  id: string;
  name: string;
  fileName: string;
  fileType: 'obj' | 'stl' | 'gltf' | 'glb';
  downloadUrl: string;
  size: number;
  category: string;
}

/**
 * GitHub 레포지토리에서 특정 폴더의 파일 목록을 가져옵니다
 * @param owner - 레포지토리 소유자 (예: "MANGO000000")
 * @param repo - 레포지토리 이름 (예: "MVP-Hackathon")
 * @param path - 폴더 경로 (예: "models" 또는 "" for root)
 */
export async function fetchGitHubFiles(
  owner: string,
  repo: string,
  path: string = ''
): Promise<GitHubFile[]> {
  try {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
    const response = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching GitHub files:', error);
    throw error;
  }
}

/**
 * 3D 모델 파일만 필터링합니다
 */
export function filter3DModels(files: GitHubFile[]): Model3DFile[] {
  const supported3DExtensions = ['.obj', '.stl', '.gltf', '.glb'];

  return files
    .filter((file) => {
      if (file.type !== 'file' || !file.download_url) return false;
      const ext = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
      return supported3DExtensions.includes(ext);
    })
    .map((file, index) => {
      const ext = file.name.toLowerCase().substring(file.name.lastIndexOf('.') + 1);
      const nameWithoutExt = file.name.substring(0, file.name.lastIndexOf('.'));

      return {
        id: `github-model-${index}`,
        name: formatModelName(nameWithoutExt),
        fileName: file.name,
        fileType: ext as 'obj' | 'stl' | 'gltf' | 'glb',
        downloadUrl: file.download_url!,
        size: file.size,
        category: detectCategory(nameWithoutExt),
      };
    });
}

/**
 * 파일 이름을 보기 좋게 포맷합니다
 */
function formatModelName(fileName: string): string {
  return fileName
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * 파일 이름에서 카테고리를 추측합니다
 */
function detectCategory(fileName: string): string {
  const lower = fileName.toLowerCase();

  if (lower.includes('engine') || lower.includes('motor')) return '자동차 공학';
  if (lower.includes('gear') || lower.includes('transmission')) return '기계 공학';
  if (lower.includes('turbine') || lower.includes('propeller')) return '항공 공학';
  if (lower.includes('pump') || lower.includes('hydraulic')) return '유압 공학';
  if (lower.includes('circuit') || lower.includes('pcb')) return '전기 공학';
  if (lower.includes('drone') || lower.includes('quadcopter')) return '로봇 공학';

  return '기계 공학';
}

/**
 * GitHub Raw URL로 변환합니다 (대용량 파일용)
 */
export function getGitHubRawUrl(
  owner: string,
  repo: string,
  branch: string,
  filePath: string
): string {
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;
}

/**
 * 레포지토리 전체에서 3D 모델 파일을 재귀적으로 검색합니다
 */
export async function searchAll3DModels(
  owner: string,
  repo: string,
  path: string = '',
  maxDepth: number = 3,
  currentDepth: number = 0
): Promise<Model3DFile[]> {
  if (currentDepth >= maxDepth) return [];

  try {
    const files = await fetchGitHubFiles(owner, repo, path);
    const models: Model3DFile[] = [];

    // 현재 폴더의 3D 모델 파일 추가
    models.push(...filter3DModels(files));

    // 서브 폴더 재귀 검색
    const directories = files.filter((f) => f.type === 'dir');
    for (const dir of directories) {
      const subModels = await searchAll3DModels(
        owner,
        repo,
        dir.path,
        maxDepth,
        currentDepth + 1
      );
      models.push(...subModels);
    }

    return models;
  } catch (error) {
    console.error(`Error searching models in ${path}:`, error);
    return [];
  }
}
