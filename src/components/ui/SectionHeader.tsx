import React from 'react';
import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  kicker: string;
  headline: string;
  theme?: 'light' | 'dark';
  size?: 'default' | 'compact';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  headline,
  theme = 'light',
  size = 'default',
  className,
}) => {
  return (
    <div className={cn('space-y-3', className)}>
      <span
        className={cn(
          'block text-[10px] font-medium uppercase tracking-[0.18em]',
          theme === 'dark' ? 'text-white/55' : 'text-neutral-500'
        )}
      >
        {kicker}
      </span>
      <h2
        className={cn(
          'font-medium tracking-[-0.025em] leading-[1.12] whitespace-pre-line',
          size === 'compact'
            ? 'text-2xl sm:text-3xl md:text-[34px]'
            : 'text-3xl sm:text-4xl md:text-[42px]',
          theme === 'dark' ? 'text-brand-white' : 'text-brand-dark'
        )}
      >
        {headline}
      </h2>
    </div>
  );
};
