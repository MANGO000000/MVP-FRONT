import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  icon,
  className = '',
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[#00FF85] text-black hover:bg-[#00FF85]/90 shadow-[0_0_30px_rgba(0,255,133,0.4)] hover:shadow-[0_0_50px_rgba(0,255,133,0.6)]',
    secondary: 'bg-[rgba(255,255,255,0.06)] text-white border border-[rgba(0,255,133,0.3)] hover:border-[#00FF85] hover:text-[#00FF85] backdrop-blur-md',
    ghost: 'text-[rgba(255,255,255,0.7)] hover:text-[#00FF85] hover:bg-[rgba(255,255,255,0.03)]',
    outline: 'border border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.7)] hover:border-[#00FF85] hover:text-[#00FF85]'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-lg',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-xl'
  };
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}