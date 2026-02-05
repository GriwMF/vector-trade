import { cn } from '@/lib/cn';

interface MeterProps {
  value: number;
  max: number;
  label?: string;
  variant?: 'default' | 'danger' | 'warning' | 'success' | 'cyan';
  className?: string;
  showText?: boolean;
}

export function Meter({
  value,
  max,
  label,
  variant = 'default',
  className,
  showText = true,
}: MeterProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  // Determine color based on variant or dynamic rules
  let colorClass = 'bg-text-secondary';
  if (variant === 'cyan') colorClass = 'bg-accent-cyan';
  if (variant === 'success') colorClass = 'bg-accent-green';
  if (variant === 'warning') colorClass = 'bg-accent-amber';
  if (variant === 'danger') colorClass = 'bg-accent-red';

  return (
    <div className={className}>
      {(label || showText) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-xs text-text-muted uppercase tracking-wider">{label}</span>
          )}
          {showText && (
            <span className="text-xs font-mono text-text-secondary">
              {value}/{max}
            </span>
          )}
        </div>
      )}

      <div className="flex gap-0.5 h-1.5 w-full">
        {/* Render segmented meter effect */}
        {Array.from({ length: 10 }).map((_, i) => {
          const isActive = percentage >= (i + 1) * 10;
          return (
            <div
              key={i}
              className={cn(
                'flex-1 rounded-sm transition-colors duration-300',
                isActive ? colorClass : 'bg-bg-elevated'
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
