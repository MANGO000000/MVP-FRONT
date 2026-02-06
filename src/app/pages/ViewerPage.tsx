import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Box, 
  ChevronLeft, 
  ChevronDown,
  ChevronRight,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Bookmark,
  BookmarkCheck,
  Send,
  Download,
  MessageSquare,
  FileText,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { Model3D } from '../components/Model3D';
import { GitHubConnectionTest } from '../components/GitHubConnectionTest';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';

// 로봇 암 부품 정보
const modelData: Record<string, any> = {
  'base-gear': {
    name: '베이스 기어',
    category: '로봇 공학',
    description: '로봇 암의 기초 회전 구동을 담당하는 기어입니다. 정밀한 회전 제어가 가능합니다.',
    partCategories: [
      {
        id: 1,
        name: '기어 치형부 (Gear Teeth)',
        description: '동력을 전달하는 톱니 구조로, 고정밀 가공이 요구됩니다.',
        expanded: false
      },
      {
        id: 2,
        name: '중심축 구멍 (Center Shaft Hole)',
        description: '모터 축과 결합되어 회전력을 전달하는 부분입니다.',
        expanded: false
      },
      {
        id: 3,
        name: '기어 본체 (Gear Body)',
        description: '구조적 강성을 제공하는 기어의 주 몸체입니다.',
        expanded: false
      }
    ]
  },
  'base-mounting-bracket': {
    name: '베이스 마운팅 브래킷',
    category: '로봇 공학',
    description: '로봇 암을 고정면에 장착하기 위한 구조물입니다. 안정적인 지지를 제공합니다.',
    partCategories: [
      {
        id: 1,
        name: '장착 구멍 (Mounting Holes)',
        description: '볼트를 통해 고정면에 결합되는 구멍들입니다.',
        expanded: false
      },
      {
        id: 2,
        name: '지지 플레이트 (Support Plate)',
        description: '하중을 분산하고 강성을 제공하는 판형 구조입니다.',
        expanded: false
      }
    ]
  },
  'base-plate': {
    name: '베이스 플레이트',
    category: '로봇 공학',
    description: '로봇 암의 하단부 기초 구조로, 모든 상부 구조를 지지합니다.',
    partCategories: [
      {
        id: 1,
        name: '장착 인터페이스 (Mounting Interface)',
        description: '다른 부품들과 결합되는 정밀 가공 면입니다.',
        expanded: false
      },
      {
        id: 2,
        name: '보강 리브 (Reinforcement Ribs)',
        description: '구조적 강성을 높이는 리브 구조입니다.',
        expanded: false
      }
    ]
  },
  'gear-link-1': {
    name: '기어 링크 1',
    category: '로봇 공학',
    description: '관절 연결부로 회전 운동을 전달하는 링크 메커니즘입니다.',
    partCategories: [
      {
        id: 1,
        name: '기어 결합부 (Gear Interface)',
        description: '베이스 기어와 맞물려 회전하는 부분입니다.',
        expanded: false
      },
      {
        id: 2,
        name: '링크 아암 (Link Arm)',
        description: '힘을 전달하는 막대 구조입니다.',
        expanded: false
      }
    ]
  },
  'gear-link-2': {
    name: '기어 링크 2',
    category: '로봇 공학',
    description: '두 번째 관절 링크로 추가적인 회전축을 제공합니다.',
    partCategories: [
      {
        id: 1,
        name: '이중 관절 (Double Joint)',
        description: '두 개의 회전축을 지원하는 복합 관절입니다.',
        expanded: false
      },
      {
        id: 2,
        name: '연결 허브 (Connection Hub)',
        description: '다음 링크와 연결되는 인터페이스입니다.',
        expanded: false
      }
    ]
  },
  'gripper': {
    name: '그리퍼',
    category: '로봇 공학',
    description: '로봇 암의 엔드 이펙터로 물체를 잡고 놓는 기능을 수행합니다.',
    partCategories: [
      {
        id: 1,
        name: '그리퍼 핑거 (Gripper Fingers)',
        description: '물체를 파지하는 손가락 형태 구조입니다.',
        expanded: false
      },
      {
        id: 2,
        name: '구동 메커니즘 (Actuation Mechanism)',
        description: '핑거를 열고 닫는 구동 장치입니다.',
        expanded: false
      }
    ]
  },
  'link': {
    name: '링크',
    category: '로봇 공학',
    description: '관절 사이를 연결하는 강성 부재로 힘을 전달합니다.',
    partCategories: [
      {
        id: 1,
        name: '링크 본체 (Link Body)',
        description: '하중을 견디는 주 구조체입니다.',
        expanded: false
      },
      {
        id: 2,
        name: '베어링 하우징 (Bearing Housing)',
        description: '베어링을 수용하고 부드러운 회전을 지원합니다.',
        expanded: false
      }
    ]
  },
  'pin': {
    name: '핀',
    category: '로봇 공학',
    description: '부품들을 회전 가능하게 연결하는 핀 형태의 체결 부품입니다.',
    partCategories: [
      {
        id: 1,
        name: '핀 샤프트 (Pin Shaft)',
        description: '회전축 역할을 하는 원통형 샤프트입니다.',
        expanded: false
      },
      {
        id: 2,
        name: '고정 그루브 (Retention Groove)',
        description: '핀이 빠지지 않도록 고정하는 홈입다.',
        expanded: false
      }
    ]
  }
};

type MainTab = 'ai' | 'notes';
type AiTab = 'explain' | 'function' | 'assembly' | 'theory';

export function ViewerPage() {
  const navigate = useNavigate();
  const { modelId } = useParams();
  const [mainTab, setMainTab] = useState<MainTab>('ai');
  const [activeAiTab, setActiveAiTab] = useState<AiTab>('explain');
  const [expandedCategories, setExpandedCategories] = useState<number[]>([]);
  const [checkedParts, setCheckedParts] = useState<number[]>([]);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [explodeAmount, setExplodeAmount] = useState(0); // 분해도 슬라이더
  const [leftPanelOpen, setLeftPanelOpen] = useState(true); // 좌측 패널 상태
  const [rightPanelOpen, setRightPanelOpen] = useState(true); // 우측 패널 상태

  const model = modelData[modelId || 'engine-v8'];

  if (!model) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-xl mb-4 text-white">모델을 찾을 수 없습니다</h3>
          <button
            onClick={() => navigate('/browse')}
            className="px-6 py-2 bg-[rgb(0,255,133)] text-black rounded-lg hover:bg-[rgb(0,230,120)] transition-colors"
          >
            모델 목록으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  const toggleCategory = (id: number) => {
    setExpandedCategories(prev =>
      prev.includes(id) ? prev.filter(catId => catId !== id) : [...prev, id]
    );
  };

  const togglePartCheck = (id: number) => {
    setCheckedParts(prev =>
      prev.includes(id) ? prev.filter(partId => partId !== id) : [...prev, id]
    );
  };

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    // TODO: AI 응답 구현
    setAiInput('');
  };

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 bg-[rgba(10,10,10,0.95)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.08)]">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/browse')}
              className="flex items-center gap-2 text-[rgba(255,255,255,0.7)] hover:text-[rgb(0,255,133)] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">돌아가기</span>
            </button>
            <div className="h-6 w-px bg-[rgba(255,255,255,0.1)]" />
            <div className="flex items-center gap-2">
              <Box className="w-5 h-5 text-[rgb(0,255,133)]" />
              <div>
                <h4 className="text-white font-semibold">{model.name}</h4>
                <p className="text-xs text-[rgba(255,255,255,0.5)]">{model.category}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`px-4 py-2 bg-transparent border rounded-lg transition-colors text-sm flex items-center gap-2 ${
                isBookmarked
                  ? 'border-[rgb(0,255,133)] text-[rgb(0,255,133)]'
                  : 'border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.7)] hover:border-[rgb(0,255,133)] hover:text-[rgb(0,255,133)]'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              북마크
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Sidebar - Parts List */}
        <aside 
          className={`flex-shrink-0 border-r border-[rgba(255,255,255,0.08)] bg-[rgba(5,5,5,0.8)] flex flex-col transition-all duration-300 ${
            leftPanelOpen ? 'w-72' : 'w-0'
          }`}
          style={{ overflow: leftPanelOpen ? 'visible' : 'hidden' }}
        >
          <div className="w-72 flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white">부품 목록</h3>
                <span className="text-xs text-[rgba(255,255,255,0.5)]">{model.partCategories?.length || 0}개 분류</span>
              </div>

              <div className="space-y-2">
                {model.partCategories?.map((category: any) => (
                  <div key={category.id} className="border border-[rgba(255,255,255,0.08)] rounded-lg overflow-hidden bg-[rgba(255,255,255,0.02)]">
                    <div className="flex items-center px-4 py-3 hover:bg-[rgba(0,255,133,0.05)] transition-colors group">
                      {/* Checkbox */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePartCheck(category.id);
                        }}
                        className="mr-3 flex-shrink-0"
                      >
                        <div className={`w-4 h-4 rounded border-2 transition-all ${
                          checkedParts.includes(category.id)
                            ? 'bg-[rgb(0,255,133)] border-[rgb(0,255,133)]'
                            : 'border-[rgba(255,255,255,0.3)] hover:border-[rgb(0,255,133)]'
                        } flex items-center justify-center`}>
                          {checkedParts.includes(category.id) && (
                            <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </button>
                      
                      {/* Category Info */}
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="flex-1 flex items-center justify-between text-left"
                      >
                        <span className="text-sm text-white group-hover:text-[rgb(0,255,133)] transition-colors">
                          {category.name}
                        </span>
                        {expandedCategories.includes(category.id) ? (
                          <ChevronDown className="w-4 h-4 text-[rgba(255,255,255,0.5)]" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[rgba(255,255,255,0.5)]" />
                        )}
                      </button>
                    </div>
                    
                    {expandedCategories.includes(category.id) && (
                      <div className="px-4 py-3 border-t border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.3)]">
                        <p className="text-xs text-[rgba(255,255,255,0.6)] leading-relaxed">
                          {category.description}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 모델 라이브러리 버튼 - 맨 아래 고정 */}
            <div className="flex-shrink-0 p-5 border-t border-[rgba(255,255,255,0.08)]">
              <button
                onClick={() => navigate('/browse')}
                className="w-full px-4 py-2 bg-[rgba(0,255,133,0.1)] border border-[rgba(0,255,133,0.3)] text-[rgb(0,255,133)] rounded-lg hover:bg-[rgba(0,255,133,0.15)] transition-colors text-sm"
              >
                모델 라이브러리
              </button>
            </div>
          </div>
        </aside>

        {/* Left Panel Toggle Button */}
        <button
          onClick={() => setLeftPanelOpen(!leftPanelOpen)}
          className="absolute top-1/2 -translate-y-1/2 z-50 w-10 h-20 bg-[rgba(0,255,133,0.1)] border border-[rgba(0,255,133,0.3)] hover:bg-[rgba(0,255,133,0.15)] rounded-r-lg flex items-center justify-center transition-all duration-300"
          style={{ left: leftPanelOpen ? '288px' : '0px' }}
        >
          {leftPanelOpen ? (
            <ChevronLeft className="w-5 h-5 text-[rgb(0,255,133)]" />
          ) : (
            <ChevronRight className="w-5 h-5 text-[rgb(0,255,133)]" />
          )}
        </button>

        {/* Center & Right - Resizable Panels */}
        <PanelGroup direction="horizontal" className="flex-1">
          {/* Center - 3D Viewer */}
          <Panel defaultSize={65} minSize={30}>
            <main className="h-full flex flex-col relative" style={{
              background: 'radial-gradient(ellipse at 20% 50%, rgba(0,255,133,0.08) 0%, rgba(0,0,0,0) 50%), radial-gradient(ellipse at 80% 50%, rgba(0,100,255,0.06) 0%, rgba(0,0,0,0) 50%), black'
            }}>
              {/* 3D Canvas */}
              <div className="flex-1 relative">
                {/* Placeholder for 3D viewer */}
                <Model3D modelId={modelId || 'engine-v8'} />
              </div>

              {/* Bottom Controls */}
              <div className="flex-shrink-0 px-6 py-4 border-t border-[rgba(255,255,255,0.08)] bg-[rgba(5,5,5,0.8)]">
                {/* Exploded View Slider */}
                <div className="mb-4 flex items-center gap-4">
                  <span className="text-xs font-medium text-[rgba(255,255,255,0.7)] whitespace-nowrap min-w-[80px]">
                    폭발도
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={explodeAmount}
                    onChange={(e) => setExplodeAmount(Number(e.target.value))}
                    className="flex-1 h-1 bg-[rgba(255,255,255,0.1)] rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, rgb(0,255,133) 0%, rgb(0,255,133) ${explodeAmount}%, rgba(255,255,255,0.1) ${explodeAmount}%, rgba(255,255,255,0.1) 100%)`
                    }}
                  />
                  <span className="text-xs font-mono text-[rgb(0,255,133)] min-w-[40px] text-right">
                    {explodeAmount}%
                  </span>
                </div>

                {/* Instructions */}
                <div className="flex items-center justify-center gap-3 text-xs text-[rgba(255,255,255,0.5)]">
                  {/* Rotate & Select - Combined Button */}
                  <div className="h-9 px-4 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] rounded-lg flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  
                  {/* Zoom - Separate Button */}
                  <div className="h-9 px-4 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] rounded-lg flex items-center gap-2">
                    <ZoomIn className="w-4 h-4" />
                    <span>Scroll to zoom</span>
                  </div>

                  {/* AI Panel Toggle Button */}
                  <button
                    onClick={() => setRightPanelOpen(!rightPanelOpen)}
                    className="h-9 px-4 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] hover:border-[rgba(0,255,133,0.3)] hover:bg-[rgba(0,255,133,0.05)] rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>AI</span>
                  </button>
                </div>
              </div>
            </main>
          </Panel>

          {/* Resize Handle */}
          {rightPanelOpen && (
            <>
              <PanelResizeHandle className="w-1 bg-[rgba(255,255,255,0.08)] hover:bg-[rgb(0,255,133)] transition-colors cursor-col-resize" />
              
              {/* Right Sidebar - AI Assistant & Notes */}
              <Panel defaultSize={35} minSize={20} maxSize={50}>
                <aside className="h-full border-l border-[rgba(255,255,255,0.08)] bg-[rgba(5,5,5,0.8)] flex flex-col">
                  {/* Main Tabs Header */}
                  <div className="flex-shrink-0 px-5 pt-5 pb-3 border-b border-[rgba(255,255,255,0.08)]">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setMainTab('ai')}
                        className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 ${
                          mainTab === 'ai'
                            ? 'bg-transparent border-b-2 border-[rgb(0,255,133)] text-[rgb(0,255,133)]'
                            : 'bg-transparent text-[rgba(255,255,255,0.6)] hover:text-[rgba(255,255,255,0.9)]'
                        }`}
                      >
                        <MessageSquare className="w-4 h-4" />
                        AI 어시스턴트
                      </button>
                      <button
                        onClick={() => setMainTab('notes')}
                        className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 ${
                          mainTab === 'notes'
                            ? 'bg-transparent border-b-2 border-[rgb(0,255,133)] text-[rgb(0,255,133)]'
                            : 'bg-transparent text-[rgba(255,255,255,0.6)] hover:text-[rgba(255,255,255,0.9)]'
                        }`}
                      >
                        <FileText className="w-4 h-4" />
                        학습 노트
                      </button>
                    </div>
                  </div>

                  {/* AI Assistant Content */}
                  {mainTab === 'ai' && (
                    <>
                      {/* Quiz Button Only */}
                      <div className="flex-shrink-0 p-5 border-b border-[rgba(255,255,255,0.08)]">
                        <button 
                          onClick={() => {
                            // TODO: Quiz 기능 구현
                            console.log('Quiz 시작');
                          }}
                          className="w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.7)] hover:bg-[rgba(0,255,133,0.05)] hover:border-[rgba(0,255,133,0.3)] hover:text-[rgb(0,255,133)] transition-colors"
                        >
                          Quiz
                        </button>
                      </div>

                      {/* AI Content Area */}
                      <div className="flex-1 overflow-y-auto p-5">
                        <div className="bg-[rgba(0,255,133,0.05)] border border-[rgba(0,255,133,0.2)] rounded-lg p-4">
                          <p className="text-sm text-[rgba(255,255,255,0.8)] leading-relaxed">
                            안녕하세요! 학습을 도와드릴 AI 어시스턴트입니다. 궁금한 부품이나 원리에 대해 질문해주세요.
                          </p>
                        </div>
                      </div>

                      {/* AI Input Area */}
                      <form onSubmit={handleAiSubmit} className="flex-shrink-0 p-5 border-t border-[rgba(255,255,255,0.08)]">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={aiInput}
                            onChange={(e) => setAiInput(e.target.value)}
                            placeholder="Ask about this part or the whole structure..."
                            className="flex-1 px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white text-sm placeholder:text-[rgba(255,255,255,0.4)] focus:outline-none focus:border-[rgb(0,255,133)] transition-colors"
                          />
                          <button
                            type="submit"
                            className="w-10 h-10 flex items-center justify-center bg-[rgb(0,255,133)] text-black rounded-lg hover:bg-[rgb(0,230,120)] transition-colors flex-shrink-0"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </form>
                    </>
                  )}

                  {/* Notes Content */}
                  {mainTab === 'notes' && (
                    <>
                      {/* Notes Header */}
                      <div className="flex-shrink-0 p-5 border-b border-[rgba(255,255,255,0.08)]">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-white">나의 학습 노트</h4>
                          <button className="px-3 py-1.5 bg-transparent border border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.7)] rounded-lg hover:border-[rgb(0,255,133)] hover:text-[rgb(0,255,133)] transition-colors text-xs flex items-center gap-2">
                            <Download className="w-3 h-3" />
                            PDF 내보내기
                          </button>
                        </div>
                      </div>

                      {/* Notes Content Area */}
                      <div className="flex-1 p-5">
                        <textarea
                          value={noteContent}
                          onChange={(e) => setNoteContent(e.target.value)}
                          placeholder="학습 내용을 메모하세요..."
                          className="w-full h-full p-4 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white text-sm placeholder:text-[rgba(255,255,255,0.4)] resize-none focus:outline-none focus:border-[rgb(0,255,133)] transition-colors"
                        />
                      </div>
                    </>
                  )}
                </aside>
              </Panel>
            </>
          )}
        </PanelGroup>
      </div>
    </div>
  );
}