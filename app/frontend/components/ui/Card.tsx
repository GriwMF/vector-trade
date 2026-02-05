import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'hover';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg bg-bg-surface border border-border-default shadow-lg shadow-black/20 overflow-hidden',
          variant === 'hover' && 'transition-colors hover:border-border-accent',
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';
