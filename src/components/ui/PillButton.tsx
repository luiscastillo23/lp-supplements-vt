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
        type="button"
        className={cn(
          'bg-brand-lime text-brand-dark font-medium text-xs px-6 py-2.5 rounded-full whitespace-nowrap shrink-0 transition-transform duration-200 hover:brightness-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark',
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
      type="button"
      className={cn(
        'group inline-flex items-center rounded-full p-1 pl-6 gap-4 text-xs font-medium tracking-tight whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2',
        isDarkBg
          ? 'bg-brand-lime text-brand-dark hover:brightness-95 focus-visible:ring-offset-brand-dark'
          : 'bg-brand-dark text-brand-white hover:bg-neutral-800 focus-visible:ring-offset-brand-white',
        className
      )}
      {...props}
    >
      <span>{label}</span>
      <span
        className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5',
          isDarkBg
            ? 'bg-brand-dark text-brand-white'
            : 'bg-brand-lime text-brand-dark'
        )}
      >
        <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
      </span>
    </button>
  );
};
