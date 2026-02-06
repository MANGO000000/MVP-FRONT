import { useState } from 'react';
import { RotateCw, ZoomIn, ZoomOut } from 'lucide-react';

interface Viewer3DProps {
  explodeValue: number;
  onPartClick: (partName: string) => void;
}

export function Viewer3D({ explodeValue, onPartClick }: Viewer3DProps) {
  const [zoom, setZoom] = useState(100);
  
  const parts = ['실린더 블록', '피스톤', '크랭크샤프트', '캠샤프트', '실린더 헤드'];

  return (
    <div className="w-full h-full relative bg-secondary rounded-xl border border-glass-border overflow-hidden group">
      {/* 3D Viewer Placeholder */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0, 255, 133, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 255, 133, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Center Object */}
        <div className="relative">
          <div 
            className="text-8xl transition-all duration-500"
            style={{ 
              transform: `scale(${zoom / 100}) rotate(${explodeValue * 3.6}deg)`
            }}
          >
            🔧
          </div>
          
          {/* Exploded Parts Indicator */}
          {explodeValue > 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              {[0, 72, 144, 216, 288].map((angle, idx) => {
                const distance = explodeValue * 1.5;
                const x = Math.cos((angle * Math.PI) / 180) * distance;
                const y = Math.sin((angle * Math.PI) / 180) * distance;
                
                return (
                  <div
                    key={idx}
                    className="absolute w-8 h-8 rounded-lg bg-neon-glow border border-glass-bright flex items-center justify-center cursor-pointer hover:border-neon-green transition-all"
                    style={{
                      transform: `translate(${x}px, ${y}px)`
                    }}
                    onClick={() => onPartClick(parts[idx])}
                  >
                    <div className="w-3 h-3 bg-neon-green rounded-sm" />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Info Overlay */}
        <div className="absolute top-4 left-4">
          <div className="bg-glass-2 backdrop-blur-md border border-glass-border rounded-lg px-4 py-2">
            <p className="text-xs text-muted">분해도: {explodeValue}% | 줌: {zoom}%</p>
          </div>
        </div>

        {/* Placeholder Text */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <div className="bg-glass-2 backdrop-blur-md border border-glass-border rounded-lg px-4 py-2">
            <p className="text-xs text-muted">
              실제 Three.js 3D 렌더링은 추후 구현 예정
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setZoom(Math.min(200, zoom + 10))}
          className="w-10 h-10 rounded-lg bg-glass-2 backdrop-blur-md border border-glass-border flex items-center justify-center text-secondary hover:text-neon-green hover:border-glass-bright transition-all"
          title="확대"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <button
          onClick={() => setZoom(Math.max(50, zoom - 10))}
          className="w-10 h-10 rounded-lg bg-glass-2 backdrop-blur-md border border-glass-border flex items-center justify-center text-secondary hover:text-neon-green hover:border-glass-bright transition-all"
          title="축소"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        <button
          onClick={() => setZoom(100)}
          className="w-10 h-10 rounded-lg bg-glass-2 backdrop-blur-md border border-glass-border flex items-center justify-center text-secondary hover:text-neon-green hover:border-glass-bright transition-all"
          title="초기화"
        >
          <RotateCw className="w-5 h-5" />
        </button>
      </div>

      {/* Axis Helper */}
      <div className="absolute top-4 right-4">
        <div className="w-16 h-16 bg-glass-2 backdrop-blur-md border border-glass-border rounded-lg p-2">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <line x1="50" y1="50" x2="80" y2="50" stroke="#00FF85" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="20" stroke="#00D4FF" strokeWidth="2" />
            <line x1="50" y1="50" x2="35" y2="65" stroke="#B57BFF" strokeWidth="2" />
            <text x="85" y="55" fill="#00FF85" fontSize="12">X</text>
            <text x="52" y="15" fill="#00D4FF" fontSize="12">Y</text>
            <text x="25" y="75" fill="#B57BFF" fontSize="12">Z</text>
          </svg>
        </div>
      </div>
    </div>
  );
}
