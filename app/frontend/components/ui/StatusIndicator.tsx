import { cn } from '@/lib/cn';

interface StatusIndicatorProps {
  status: 'green' | 'amber' | 'red' | 'gray';
  label?: string;
  className?: string;
  animate?: boolean;
}

export function StatusIndicator({
  status,
  label,
  className,
  animate = true,
}: StatusIndicatorProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="relative flex items-center justify-center w-2.5 h-2.5">
        {animate && status !== 'gray' && (
          <span
            className={cn(
              'absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping',
              {
                'bg-accent-green': status === 'green',
                'bg-accent-amber': status === 'amber',
                'bg-accent-red': status === 'red',
              }
            )}
          />
        )}
        <span
          className={cn(
            'relative inline-flex rounded-full h-2 w-2',
            {
              'bg-accent-green': status === 'green',
              'bg-accent-amber': status === 'amber',
              'bg-accent-red': status === 'red',
              'bg-text-muted': status === 'gray',
            }
          )}
        />
      </div>
      {label && (
        <span
          className={cn(
            'text-xs font-medium uppercase tracking-wide',
            {
              'text-accent-green': status === 'green',
              'text-accent-amber': status === 'amber',
              'text-accent-red': status === 'red',
              'text-text-muted': status === 'gray',
            }
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
