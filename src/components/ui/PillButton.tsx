import React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'dark-bg' | 'light-bg' | 'simple-lime';
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  variant = 'dark-bg',
  className,
  ...props
}) => {
  if (variant === 'simple-lime') {
    return (
      <button
        className={cn(
          'bg-brand-lime text-brand-dark font-semibold text-xs px-5 py-2.5 rounded-full transition-transform hover:scale-105 active:scale-95',
          className
        )}
        {...props}
      >
        {label}
      </button>
    );
  }

  const isDarkBg = variant === 'dark-bg';

  return (
    <button
      className={cn('group inline-flex items-center gap-1.5 focus:outline-none', className)}
      {...props}
    >
      <span
        className={cn(
          'px-6 py-3 rounded-full text-xs font-semibold tracking-tight transition-all duration-200',
          isDarkBg
            ? 'bg-brand-lime text-brand-dark group-hover:brightness-105'
            : 'bg-brand-dark text-brand-white group-hover:bg-neutral-800'
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5',
          isDarkBg
            ? 'border border-white/25 text-brand-white group-hover:border-brand-lime group-hover:text-brand-lime'
            : 'bg-brand-lime text-brand-dark'
        )}
      >
        <ArrowRight className="w-4 h-4" />
      </span>
    </button>
  );
};
