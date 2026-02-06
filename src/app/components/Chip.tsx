import { ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'info' | 'warning';
  onClick?: () => void;
}

export function Chip({ children, variant = 'default', onClick }: ChipProps) {
  const variants = {
    default: 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.7)]',
    success: 'bg-[rgba(0,255,133,0.15)] border-[rgba(0,255,133,0.3)] text-[rgb(0,255,133)]',
    info: 'bg-[rgba(255,255,255,0.06)] border-[rgba(0,212,255,0.3)] text-[rgb(0,212,255)]',
    warning: 'bg-[rgba(255,255,255,0.06)] border-[rgba(181,123,255,0.3)] text-[rgb(181,123,255)]'
  };

  const hoverStyle = onClick ? 'cursor-pointer hover:border-[rgb(0,255,133)] hover:text-[rgb(0,255,133)]' : '';

  return (
    <span
      onClick={onClick}
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border transition-all ${variants[variant]} ${hoverStyle}`}
    >
      {children}
    </span>
  );
}
