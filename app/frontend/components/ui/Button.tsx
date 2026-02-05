import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-base disabled:opacity-50 disabled:pointer-events-none',
          {
            'bg-accent-cyan text-bg-base hover:bg-accent-cyan-muted focus:ring-accent-cyan': variant === 'primary',
            'bg-bg-elevated border border-border-default text-text-primary hover:bg-bg-overlay focus:ring-border-default': variant === 'secondary',
            'bg-red-900/30 border border-accent-red text-accent-red hover:bg-red-900/50 focus:ring-accent-red': variant === 'danger',
            'text-text-secondary hover:text-text-primary hover:bg-bg-elevated focus:ring-text-primary': variant === 'ghost',
            'border border-border-default text-text-primary hover:border-accent-cyan hover:text-accent-cyan bg-transparent': variant === 'outline',

            'px-2.5 py-1.5 text-xs': size === 'sm',
            'px-4 py-2 text-sm': size === 'md',
            'px-6 py-3 text-base': size === 'lg',

            'w-full': fullWidth,
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
