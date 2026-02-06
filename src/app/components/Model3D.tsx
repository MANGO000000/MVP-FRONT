import { useState, useEffect, useRef } from 'react';
import { RotateCw, ZoomIn, ZoomOut, Loader2 } from 'lucide-react';
import { fetchGLBAsBlob, findActualModelPath } from '../../utils/githubLoader';

// model-viewer 웹 컴포넌트 타입 선언
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

interface Model3DProps {
  modelId: string;
}

export function Model3D({ modelId }: Model3DProps) {
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(100);
  const [foundPath, setFoundPath] = useState<string>('');
  const modelViewerRef = useRef<any>(null);

  const getModelEmoji = (id: string) => {
    if (id.includes('gear')) return '⚙️';
    if (id.includes('bracket')) return '🔩';
    if (id.includes('plate')) return '📐';
    if (id.includes('link')) return '🔗';
    if (id.includes('gripper')) return '🤖';
    if (id.includes('pin')) return '📌';
    return '🔧';
  };

  const getModelName = (id: string) => {
    if (id === 'base-gear') return '베이스 기어';
    if (id === 'base-mounting-bracket') return '베이스 마운팅 브래킷';
    if (id === 'base-plate') return '베이스 플레이트';
    if (id === 'gear-link-1') return '기어 링크 1';
    if (id === 'gear-link-2') return '기어 링크 2';
    if (id === 'gripper') return '그리퍼';
    if (id === 'link') return '링크';
    if (id === 'pin') return '핀';
    return '3D 모델';
  };

  useEffect(() => {
    let mounted = true;
    let blobUrl: string | null = null;

    async function loadModel() {
      try {
        setLoading(true);
        setError(null);

        console.log(`🔍 Finding model path for: ${modelId}`);
        const filePath = await findActualModelPath(modelId);
        
        if (!filePath) {
          throw new Error('모델 파일을 찾을 수 없습니다. GitHub 위젯에서 경로를 확인해주세요.');
        }

        console.log(`📂 Found model at: ${filePath}`);
        console.log(`⬇️ Downloading from GitHub...`);
        
        setFoundPath(filePath); // Store the found path
        
        blobUrl = await fetchGLBAsBlob(filePath);
        
        if (!blobUrl) {
          throw new Error('모델 파일을 불러올 수 없습니다. 파일이 손상되었거나 접근할 수 없습니다.');
        }

        console.log(`✅ Model loaded successfully!`);
        
        if (mounted) {
          setModelUrl(blobUrl);
          setLoading(false);
        }
      } catch (err) {
        console.error('❌ Failed to load model:', err);
        if (mounted) {
          setError(err instanceof Error ? err.message : '알 수 없는 오류');
          setLoading(false);
        }
      }
    }

    loadModel();

    return () => {
      mounted = false;
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [modelId]);

  // model-viewer 스크립트 로드
  useEffect(() => {
    if (!document.querySelector('script[src*="model-viewer"]')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js';
      document.head.appendChild(script);
    }
  }, []);

  const handleReset = () => {
    if (modelViewerRef.current) {
      modelViewerRef.current.resetTurntableRotation();
      modelViewerRef.current.fieldOfView = 'auto';
      setZoom(100);
    }
  };

  const handleZoomIn = () => {
    if (modelViewerRef.current) {
      const currentFOV = modelViewerRef.current.fieldOfView || 45;
      modelViewerRef.current.fieldOfView = `${Math.max(10, currentFOV - 5)}deg`;
      setZoom(Math.min(200, zoom + 10));
    }
  };

  const handleZoomOut = () => {
    if (modelViewerRef.current) {
      const currentFOV = modelViewerRef.current.fieldOfView || 45;
      modelViewerRef.current.fieldOfView = `${Math.min(90, currentFOV + 5)}deg`;
      setZoom(Math.max(50, zoom - 10));
    }
  };

  return (
    <div className="w-full h-full relative bg-black overflow-hidden">
      {/* Grid Background */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 255, 133, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 255, 133, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Loading State */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black">
          <Loader2 className="w-12 h-12 text-[rgb(0,255,133)] animate-spin mb-4" />
          <p className="text-white text-lg">GitHub에서 모델 로딩 중...</p>
          <p className="text-[rgba(255,255,255,0.6)] text-sm mt-2">{modelId}</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black">
          <div className="text-6xl mb-4">⚠️</div>
          <p className="text-white text-lg mb-2">모델 로드 실패</p>
          <p className="text-[rgba(255,255,255,0.6)] text-sm">{error}</p>
        </div>
      )}

      {/* Model Viewer */}
      {modelUrl && !loading && (
        <model-viewer
          ref={modelViewerRef}
          src={modelUrl}
          alt={getModelName(modelId)}
          camera-controls
          auto-rotate
          auto-rotate-delay="3000"
          rotation-per-second="30deg"
          shadow-intensity="1"
          environment-image="neutral"
          exposure="1"
          style={{
            width: '100%',
            height: '100%',
            '--progress-bar-color': 'rgb(0, 255, 133)',
            '--progress-bar-height': '3px'
          }}
        />
      )}

      {/* Info Overlay - Top Left */}
      <div className="absolute top-6 left-6 bg-[rgba(0,0,0,0.8)] backdrop-blur-md border border-[rgba(0,255,133,0.3)] rounded-lg px-4 py-3 z-10">
        <div className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
          {getModelEmoji(modelId)} {getModelName(modelId)}
        </div>
        <div className="text-xs text-[rgba(255,255,255,0.6)]">
          GitHub: {foundPath || modelId}
        </div>
      </div>

      {/* Axis Helper - Top Right */}
      <div className="absolute top-6 right-6 z-10">
        <div className="w-20 h-20 bg-[rgba(0,0,0,0.8)] backdrop-blur-md border border-[rgba(0,255,133,0.3)] rounded-lg p-3">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* X Axis - Green */}
            <line x1="50" y1="50" x2="85" y2="50" stroke="#00FF85" strokeWidth="3" />
            <text x="90" y="55" fill="#00FF85" fontSize="14" fontWeight="bold">X</text>
            
            {/* Y Axis - Blue */}
            <line x1="50" y1="50" x2="50" y2="15" stroke="#00D4FF" strokeWidth="3" />
            <text x="52" y="12" fill="#00D4FF" fontSize="14" fontWeight="bold">Y</text>
            
            {/* Z Axis - Purple */}
            <line x1="50" y1="50" x2="30" y2="70" stroke="#B57BFF" strokeWidth="3" />
            <text x="20" y="80" fill="#B57BFF" fontSize="14" fontWeight="bold">Z</text>
          </svg>
        </div>
      </div>

      {/* Controls - Bottom Right */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-10">
        <button
          onClick={handleZoomIn}
          className="w-12 h-12 rounded-lg bg-[rgba(0,0,0,0.8)] backdrop-blur-md border border-[rgba(0,255,133,0.3)] flex items-center justify-center text-[rgb(0,255,133)] hover:bg-[rgba(0,255,133,0.1)] transition-all"
          title="확대"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-12 h-12 rounded-lg bg-[rgba(0,0,0,0.8)] backdrop-blur-md border border-[rgba(0,255,133,0.3)] flex items-center justify-center text-[rgb(0,255,133)] hover:bg-[rgba(0,255,133,0.1)] transition-all"
          title="축소"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        <button
          onClick={handleReset}
          className="w-12 h-12 rounded-lg bg-[rgba(0,0,0,0.8)] backdrop-blur-md border border-[rgba(0,255,133,0.3)] flex items-center justify-center text-[rgb(0,255,133)] hover:bg-[rgba(0,255,133,0.1)] transition-all"
          title="초기화"
        >
          <RotateCw className="w-5 h-5" />
        </button>
      </div>

      {/* Instructions - Bottom Center */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[rgba(0,0,0,0.8)] backdrop-blur-md border border-[rgba(0,255,133,0.3)] rounded-lg px-4 py-2 z-10">
        <p className="text-xs text-[rgba(255,255,255,0.7)] text-center">
          마우스 드래그: 회전 | 스크롤: 확대/축소 | 실시간 GitHub GLB 렌더링
        </p>
      </div>
    </div>
  );
}