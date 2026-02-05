import { cn } from '@/lib/cn';

interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: 'cyan' | 'amber' | 'green' | 'red';
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  variant = 'cyan',
  label,
  showValue = false,
  size = 'md',
  className,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="flex justify-between items-end mb-1">
          {label && (
            <span className="text-xs text-text-muted uppercase tracking-wider">
              {label}
            </span>
          )}
          {showValue && (
            <span className="text-xs font-mono text-text-primary">
              {Math.round(value)}/{max}
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          'w-full bg-bg-elevated rounded-full overflow-hidden border border-border-subtle',
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        )}
      >
        <div
          className={cn(
            'h-full transition-all duration-500 ease-out',
            {
              'bg-accent-cyan shadow-[0_0_8px_rgba(0,212,255,0.4)]': variant === 'cyan',
              'bg-accent-amber shadow-[0_0_8px_rgba(255,184,0,0.4)]': variant === 'amber',
              'bg-accent-green shadow-[0_0_8px_rgba(0,255,136,0.4)]': variant === 'green',
              'bg-accent-red shadow-[0_0_8px_rgba(255,61,90,0.4)]': variant === 'red',
            }
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
