import React from 'react';
import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  kicker: string;
  headline: string;
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  headline,
  theme = 'light',
  className,
}) => {
  return (
    <div className={cn('space-y-3', className)}>
      <span
        className={cn(
          'block text-[10px] font-semibold uppercase tracking-[0.2em]',
          theme === 'dark' ? 'text-white/60' : 'text-neutral-500'
        )}
      >
        {kicker}
      </span>
      <h2
        className={cn(
          'text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] whitespace-pre-line',
          theme === 'dark' ? 'text-brand-white' : 'text-brand-dark'
        )}
      >
        {headline}
      </h2>
    </div>
  );
};
