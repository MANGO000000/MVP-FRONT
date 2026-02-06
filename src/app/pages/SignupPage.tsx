import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { Input } from '../components/Input';
import { Box, Github } from 'lucide-react';

export function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: 실제 회원가입 로직 구현
    if (formData.password !== formData.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다');
      return;
    }
    navigate('/browse');
  };

  const handleSocialSignup = (provider: string) => {
    // TODO: 소셜 회원가입 구현
    console.log(`Signup with ${provider}`);
    navigate('/browse');
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex flex-col items-center justify-center px-4 py-6">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[600px] h-[600px] -top-48 -left-48 bg-[radial-gradient(circle,rgba(0,255,133,0.15)_0%,transparent_70%)] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute w-[500px] h-[500px] top-1/4 -right-32 bg-[radial-gradient(circle,rgba(0,100,255,0.12)_0%,transparent_70%)] animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
        <div className="absolute w-[700px] h-[700px] -bottom-64 left-1/3 bg-[radial-gradient(circle,rgba(0,255,133,0.1)_0%,transparent_70%)] animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
      </div>
      
      {/* SIMVEX Logo - Centered at top */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-3 text-[rgba(255,255,255,0.9)] hover:text-[rgb(0,255,133)] transition-colors group"
        >
          <div className="w-12 h-12 rounded-xl bg-[rgb(0,255,133)] flex items-center justify-center group-hover:scale-110 transition-transform">
            <Box className="w-6 h-6 text-black" />
          </div>
          <span className="text-2xl font-bold tracking-tight">SIMVEX</span>
        </button>
      </div>

      {/* Signup Form */}
      <div className="relative z-10 w-full max-w-[420px] mt-20">
        <GlassCard className="p-7">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-2 text-white">회원가입</h2>
            <p className="text-base text-[rgba(255,255,255,0.6)]">3D 학습을 시작하세요</p>
          </div>

          {/* Social Signup */}
          <div className="space-y-3 mb-6">
            <Button
              variant="outline"
              className="w-full justify-center h-11 text-base"
              onClick={() => handleSocialSignup('google')}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google로 계속하기
            </Button>

            <Button
              variant="outline"
              className="w-full justify-center h-11 text-base"
              onClick={() => handleSocialSignup('github')}
            >
              <Github className="w-5 h-5" />
              GitHub로 계속하기
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[rgba(255,255,255,0.1)]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[rgba(0,0,0,0.8)] text-[rgba(255,255,255,0.45)]">또는</span>
            </div>
          </div>

          {/* Email Signup Form */}
          <form onSubmit={handleSignup} className="space-y-3.5">
            <Input
              type="text"
              label="이름"
              placeholder="홍길동"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              type="email"
              label="이메일"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <Input
              type="password"
              label="비밀번호"
              placeholder="8자 이상 입력하세요"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              minLength={8}
            />

            <Input
              type="password"
              label="비밀번호 확인"
              placeholder="비밀번호를 다시 입력하세요"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />

            <div className="text-xs text-[rgba(255,255,255,0.45)] pt-1">
              회원가입 시{' '}
              <a href="#" className="text-[rgb(0,255,133)] hover:text-[rgb(0,230,120)] transition-colors">
                이용약관
              </a>
              {' '}및{' '}
              <a href="#" className="text-[rgb(0,255,133)] hover:text-[rgb(0,230,120)] transition-colors">
                개인정보처리방침
              </a>
              에 동의하게 됩니다.
            </div>

            <Button type="submit" variant="primary" className="w-full justify-center h-11 text-base font-semibold mt-2">
              회원가입
            </Button>
          </form>

          <div className="mt-5 text-center text-base">
            <span className="text-[rgba(255,255,255,0.6)]">이미 계정이 있으신가요? </span>
            <button
              onClick={() => navigate('/login')}
              className="text-[rgb(0,255,133)] hover:text-[rgb(0,230,120)] font-semibold transition-colors"
            >
              로그인
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}