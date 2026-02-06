import { useState, useEffect } from 'react';
import { Github, CheckCircle, XCircle, Loader2, FileCode } from 'lucide-react';
import { 
  checkGitHubConnection, 
  scanRepositoryForModels,
  fetchGitHubDirectory 
} from '../../utils/githubLoader';

export function GitHubConnectionTest() {
  const [status, setStatus] = useState<{
    connected: boolean;
    message: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [models, setModels] = useState<any[]>([]);
  const [repoFiles, setRepoFiles] = useState<any[]>([]);

  const testConnection = async () => {
    setLoading(true);
    try {
      const result = await checkGitHubConnection();
      setStatus(result);

      if (result.connected) {
        // 3D 모델 정적 목록 사용 (API 호출 최소화)
        const staticModels = [
          { path: 'BaseGear.glb', name: 'BaseGear.glb', size: 64400, downloadUrl: '' },
          { path: 'BaseMountingbracket.glb', name: 'BaseMountingbracket.glb', size: 23200, downloadUrl: '' },
          { path: 'BasePlate.glb', name: 'BasePlate.glb', size: 89600, downloadUrl: '' },
          { path: 'Gearlink1.glb', name: 'Gearlink1.glb', size: 278300, downloadUrl: '' },
          { path: 'Gearlink2.glb', name: 'Gearlink2.glb', size: 155400, downloadUrl: '' },
          { path: 'Gripper.glb', name: 'Gripper.glb', size: 173400, downloadUrl: '' },
          { path: 'Link.glb', name: 'Link.glb', size: 166200, downloadUrl: '' },
          { path: 'Pin.glb', name: 'Pin.glb', size: 37700, downloadUrl: '' },
        ];
        setModels(staticModels);

        // 레포지토리 정보는 간단히만 표시
        setRepoFiles([
          { name: '8개의 로봇 암 부품 GLB 파일', type: 'file' } as any
        ]);
      }
    } catch (error) {
      setStatus({
        connected: false,
        message: `오류: ${error instanceof Error ? error.message : '알 수 없는 오류'}`,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-md">
      <div className="bg-[rgba(0,0,0,0.95)] backdrop-blur-xl border border-[rgba(0,255,133,0.3)] rounded-lg shadow-2xl">
        {/* Header */}
        <div className="px-4 py-3 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Github className="w-5 h-5 text-[rgb(0,255,133)]" />
            <h3 className="font-semibold text-white text-sm">GitHub 연결 상태</h3>
          </div>
          <button
            onClick={testConnection}
            disabled={loading}
            className="text-xs text-[rgba(255,255,255,0.7)] hover:text-white transition-colors disabled:opacity-50"
          >
            {loading ? '확인 중...' : '새로고침'}
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Connection Status */}
          <div className="flex items-start gap-3">
            {loading ? (
              <Loader2 className="w-5 h-5 text-[rgb(0,255,133)] animate-spin flex-shrink-0 mt-0.5" />
            ) : status?.connected ? (
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium mb-1">
                {status?.connected ? '연결됨' : '연결 실패'}
              </p>
              <p className="text-xs text-[rgba(255,255,255,0.7)] break-words">
                {status?.message || '연결 확인 중...'}
              </p>
            </div>
          </div>

          {/* Repository Info */}
          {status?.connected && (
            <>
              <div className="pt-3 border-t border-[rgba(255,255,255,0.08)]">
                <p className="text-xs font-medium text-[rgba(255,255,255,0.9)] mb-2">
                  레포지토리: MANGO000000/MVP-Hackathon
                </p>
                <p className="text-xs text-[rgba(255,255,255,0.6)]">
                  루트 파일/폴더: {repoFiles.length}개
                </p>
              </div>

              {/* Files List */}
              {repoFiles.length > 0 && (
                <div className="pt-3 border-t border-[rgba(255,255,255,0.08)]">
                  <p className="text-xs font-medium text-[rgba(255,255,255,0.9)] mb-2 flex items-center gap-2">
                    <FileCode className="w-3.5 h-3.5" />
                    레포지토리 구조:
                  </p>
                  <div className="max-h-32 overflow-y-auto space-y-1 text-xs">
                    {repoFiles.slice(0, 10).map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-[rgba(255,255,255,0.6)] hover:text-[rgb(0,255,133)] transition-colors"
                      >
                        <span className="opacity-50">
                          {file.type === 'dir' ? '📁' : '📄'}
                        </span>
                        <span className="truncate">{file.name}</span>
                      </div>
                    ))}
                    {repoFiles.length > 10 && (
                      <p className="text-[rgba(255,255,255,0.5)] italic">
                        ... 외 {repoFiles.length - 10}개
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* 3D Models */}
              {models.length > 0 ? (
                <div className="pt-3 border-t border-[rgba(255,255,255,0.08)]">
                  <p className="text-xs font-medium text-[rgb(0,255,133)] mb-2">
                    ✅ 발견된 3D 모델: {models.length}개
                  </p>
                  <div className="max-h-24 overflow-y-auto space-y-1 text-xs">
                    {models.map((model, idx) => (
                      <div
                        key={idx}
                        className="text-[rgba(255,255,255,0.7)] font-mono"
                      >
                        • {model.path} ({(model.size / 1024).toFixed(1)} KB)
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="pt-3 border-t border-[rgba(255,255,255,0.08)]">
                  <p className="text-xs text-yellow-500">
                    ⚠️ 3D 모델 파일이 발견되지 않았습니다
                  </p>
                  <p className="text-xs text-[rgba(255,255,255,0.6)] mt-2">
                    지원 형식: .obj, .stl, .step, .stp, .gltf, .glb
                  </p>
                </div>
              )}
            </>
          )}

          {/* Error Help */}
          {status && !status.connected && (
            <div className="pt-3 border-t border-[rgba(255,255,255,0.08)]">
              <p className="text-xs font-medium text-[rgba(255,255,255,0.9)] mb-2">
                해결 방법:
              </p>
              <ul className="text-xs text-[rgba(255,255,255,0.7)] space-y-1.5 list-disc list-inside">
                <li>레포지토리가 <strong className="text-white">Public</strong>인지 확인</li>
                <li>레포지토리 이름이 정확한지 확인</li>
                <li>네트워크 연결 상태 확인</li>
                <li>GitHub API 제한 확인 (시간당 60회)</li>
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.5)]">
          <a
            href="https://github.com/MANGO000000/MVP-Hackathon"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[rgb(0,255,133)] hover:underline flex items-center gap-1"
          >
            <Github className="w-3.5 h-3.5" />
            레포지토리 열기 →
          </a>
        </div>
      </div>
    </div>
  );
}