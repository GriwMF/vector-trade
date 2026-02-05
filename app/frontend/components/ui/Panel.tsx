import { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface PanelProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  headerAction?: ReactNode;
  variant?: 'default' | 'bordered' | 'elevated';
  noPadding?: boolean;
}

export function Panel({
  title,
  subtitle,
  children,
  className,
  headerAction,
  variant = 'default',
  noPadding = false,
}: PanelProps) {
  return (
    <div
      className={cn(
        'rounded-lg bg-bg-surface overflow-hidden',
        variant === 'bordered' && 'border border-border-default',
        variant === 'elevated' && 'border border-border-default shadow-lg shadow-black/30',
        className
      )}
    >
      {(title || headerAction) && (
        <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3 bg-bg-surface/50">
          <div>
            {title && (
              <h3 className="text-header text-text-secondary">{title}</h3>
            )}
            {subtitle && (
              <p className="mt-0.5 text-xs text-text-muted">{subtitle}</p>
            )}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className={cn(!noPadding && 'p-4')}>{children}</div>
    </div>
  );
}
