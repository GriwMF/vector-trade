import { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border uppercase tracking-wide',
        {
          'bg-bg-elevated text-text-secondary border-border-default': variant === 'default',
          'bg-green-900/30 text-accent-green border-accent-green/30': variant === 'success',
          'bg-amber-900/30 text-accent-amber border-accent-amber/30': variant === 'warning',
          'bg-red-900/30 text-accent-red border-accent-red/30': variant === 'danger',
          'bg-blue-900/30 text-accent-cyan border-accent-cyan/30': variant === 'info',
        },
        className
      )}
      {...props}
    />
  );
}
