import React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'dark' | 'light' | 'outline';
  icon?: React.ReactNode;
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = 'dark',
  icon,
  className,
  ...props
}) => {
  return (
    <button
      className={cn(
        'w-9 h-9 rounded-full inline-flex items-center justify-center transition-all duration-200 hover:scale-105',
        variant === 'dark' && 'bg-brand-dark text-brand-white hover:bg-brand-lime hover:text-brand-dark',
        variant === 'light' && 'bg-brand-lime text-brand-dark hover:brightness-105',
        variant === 'outline' &&
          'border border-neutral-300 text-brand-dark hover:border-brand-dark hover:bg-brand-dark hover:text-white',
        className
      )}
      {...props}
    >
      {icon ?? <ArrowRight className="w-4 h-4" />}
    </button>
  );
};
