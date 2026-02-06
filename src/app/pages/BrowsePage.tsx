import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Box, Search, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

// 실제 GitHub 로봇 암 부품 데이터
const sampleModels = [
  {
    id: 'base-gear',
    name: '베이스 기어',
    fileName: 'BaseGear.glb',
    fileType: 'glb' as const,
    downloadUrl: '',
    size: 64400,
    category: '로봇 공학',
    parts: 1,
    difficulty: '초급',
    thumbnail: '⚙️'
  },
  {
    id: 'base-mounting-bracket',
    name: '베이스 마운팅 브래킷',
    fileName: 'BaseMountingbracket.glb',
    fileType: 'glb' as const,
    downloadUrl: '',
    size: 23200,
    category: '로봇 공학',
    parts: 1,
    difficulty: '초급',
    thumbnail: '🔩'
  },
  {
    id: 'base-plate',
    name: '베이스 플레이트',
    fileName: 'BasePlate.glb',
    fileType: 'glb' as const,
    downloadUrl: '',
    size: 89600,
    category: '로봇 공학',
    parts: 1,
    difficulty: '초급',
    thumbnail: '📐'
  },
  {
    id: 'gear-link-1',
    name: '기어 링크 1',
    fileName: 'Gearlink1.glb',
    fileType: 'glb' as const,
    downloadUrl: '',
    size: 278300,
    category: '로봇 공학',
    parts: 1,
    difficulty: '중급',
    thumbnail: '🔗'
  },
  {
    id: 'gear-link-2',
    name: '기어 링크 2',
    fileName: 'Gearlink2.glb',
    fileType: 'glb' as const,
    downloadUrl: '',
    size: 155400,
    category: '로봇 공학',
    parts: 1,
    difficulty: '중급',
    thumbnail: '🔗'
  },
  {
    id: 'gripper',
    name: '그리퍼',
    fileName: 'Gripper.glb',
    fileType: 'glb' as const,
    downloadUrl: '',
    size: 173400,
    category: '로봇 공학',
    parts: 1,
    difficulty: '중급',
    thumbnail: '🤖'
  },
  {
    id: 'link',
    name: '링크',
    fileName: 'Link.glb',
    fileType: 'glb' as const,
    downloadUrl: '',
    size: 166200,
    category: '로봇 공학',
    parts: 1,
    difficulty: '중급',
    thumbnail: '🔧'
  },
  {
    id: 'pin',
    name: '핀',
    fileName: 'Pin.glb',
    fileType: 'glb' as const,
    downloadUrl: '',
    size: 37700,
    category: '로봇 공학',
    parts: 1,
    difficulty: '초급',
    thumbnail: '📌'
  }
];

export function BrowsePage() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredModels, setFilteredModels] = useState(sampleModels);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedSort, setSelectedSort] = useState('Most Popular');
  const [favoritedModels, setFavoritedModels] = useState<string[]>([]); // 즐겨찾기 모델 ID 배열

  useEffect(() => {
    // Trigger animations on mount
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '초급': return 'text-status-success';
      case '중급': return 'text-accent-blue';
      case '고급': return 'text-accent-purple';
      default: return 'text-secondary';
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term) {
      const filtered = sampleModels.filter(model =>
        model.name.toLowerCase().includes(term.toLowerCase()) ||
        model.category.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredModels(filtered);
    } else {
      setFilteredModels(sampleModels);
    }
  };

  // 즐겨찾기 토글 함수
  const toggleFavorite = (modelId: string) => {
    setFavoritedModels(prev => {
      if (prev.includes(modelId)) {
        return prev.filter(id => id !== modelId);
      } else {
        return [...prev, modelId];
      }
    });
  };

  // 즐겨찾기한 모델을 앞으로 정렬
  const sortedModels = [...filteredModels].sort((a, b) => {
    const aFavorited = favoritedModels.includes(a.id);
    const bFavorited = favoritedModels.includes(b.id);
    
    if (aFavorited && !bFavorited) return -1;
    if (!aFavorited && bFavorited) return 1;
    return 0;
  });

  return (
    <div className="min-h-screen relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(0,40,20,0.4)_0%,_rgba(0,0,0,1)_50%,_rgba(0,0,0,1)_100%)]">
      {/* Left & Right Glow Points */}
      <div className="absolute -left-40 top-1/4 w-[600px] h-[600px] bg-[#00FF85] opacity-15 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute -right-40 top-2/3 w-[500px] h-[500px] bg-[#00FF85] opacity-12 blur-[140px] rounded-full pointer-events-none" />
      
      {/* Geometric Decorations */}
      <div className="absolute w-96 h-96 top-20 -right-48 opacity-30 rounded-full border border-[rgba(255,255,255,0.1)] pointer-events-none" />
      <div className="absolute w-64 h-64 bottom-40 -left-32 opacity-20 rounded-full border border-[rgba(255,255,255,0.1)] pointer-events-none" />
      
      {/* Navigation */}
      <nav 
        className="relative z-10 flex items-center justify-between px-8 py-6 transition-all duration-700"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(-20px)'
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-[#00FF85] flex items-center justify-center">
            <Box className="w-6 h-6 text-black" />
          </div>
          <span className="text-2xl font-bold">
            <span className="text-[#00FF85]">SIMVEX</span>
          </span>
        </div>
        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-8 text-sm">
          <button 
            onClick={() => navigate('/')}
            className="text-[rgba(255,255,255,0.7)] hover:text-[#00FF85] transition-colors font-medium"
          >
            HOME
          </button>
          <button 
            onClick={() => navigate('/browse')}
            className="text-white hover:text-[#00FF85] transition-colors font-medium"
          >
            MODELS
          </button>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => navigate('/login')}>
            로그인
          </Button>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-12">
        {/* Page Title */}
        <div 
          className="mb-12 transition-all duration-1000 delay-200"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(30px)'
          }}
        >
          <h1 className="mb-4 text-4xl font-bold">
            학습할 <span className="text-[#00FF85]">모델</span>을 선택하세요
          </h1>
          <p className="text-[rgba(255,255,255,0.7)] text-lg">
            다양한 공학 모델을 3D로 탐험하고 깊이 있게 학습하세요
          </p>
        </div>

        {/* Search and Filter */}
        <div 
          className="flex gap-4 mb-8 transition-all duration-1000 delay-300"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(20px)'
          }}
        >
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgba(255,255,255,0.45)]" />
            <input
              type="text"
              placeholder="Search models..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-12 pr-4 py-3 bg-[rgba(15,15,15,0.8)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white text-sm placeholder:text-[rgba(255,255,255,0.45)] focus:outline-none focus:border-[rgb(0,255,133)] transition-colors"
            />
          </div>
          
          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none pl-4 pr-10 py-3 bg-[rgba(15,15,15,0.8)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white text-sm focus:outline-none focus:border-[rgb(0,255,133)] transition-colors cursor-pointer min-w-[180px]"
            >
              <option>All Categories</option>
              <option>로봇 공학</option>
              <option>기계 공학</option>
              <option>전기 공학</option>
            </select>
          </div>
        </div>

        {/* Models Grid - 5 columns */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 transition-all duration-1000 delay-400"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(30px)'
          }}
        >
          {sortedModels.map((model) => {
            const isFavorited = favoritedModels.includes(model.id);
            
            return (
              <div
                key={model.id} 
                className="relative bg-[rgba(15,15,15,0.8)] border border-[rgba(255,255,255,0.08)] rounded-xl overflow-hidden hover:border-[rgba(0,255,133,0.4)] transition-all duration-300 group"
              >
                {/* Thumbnail */}
                <div className="aspect-[4/3] bg-[#1a1a1a] flex items-center justify-center border-b border-[rgba(255,255,255,0.08)] group-hover:border-[rgba(0,255,133,0.2)] transition-colors overflow-hidden">
                  <ImageWithFallback
                    src={model.thumbnail}
                    alt={model.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                {/* Info */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="text-base font-semibold mb-1 text-[#00FF85] transition-colors min-h-[48px] line-clamp-2">
                        {model.name}
                      </h3>
                      <p className="text-xs text-[rgba(255,255,255,0.5)]">
                        {model.category}
                      </p>
                    </div>
                    
                    {/* Favorite Icon - Next to Title */}
                    <button 
                      className="flex-shrink-0 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(model.id);
                      }}
                    >
                      {isFavorited ? (
                        <svg className="w-5 h-5 text-[rgb(255,20,100)]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-[rgba(255,255,255,0.4)] hover:text-[rgb(255,20,100)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      className="w-full px-4 py-2.5 bg-[rgba(0,255,133,0.1)] border border-[rgba(0,255,133,0.3)] text-[rgb(0,255,133)] rounded-lg hover:bg-[rgba(0,255,133,0.15)] transition-colors text-sm font-semibold"
                      onClick={() => navigate(`/viewer/${model.id}`)}
                    >
                      Open
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State (숨김) */}
        {sortedModels.length === 0 && (
          <div className="text-center py-20">
            <Box className="w-16 h-16 mx-auto mb-4 text-[rgba(255,255,255,0.45)]" />
            <h3 className="mb-2 text-[rgba(255,255,255,0.45)]">모델을 찾을 수 없습니다</h3>
            <p className="text-[rgba(255,255,255,0.6)]">다른 검색어를 입력해보세요</p>
          </div>
        )}
      </div>
    </div>
  );
}