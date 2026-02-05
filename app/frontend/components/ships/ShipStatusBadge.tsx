import { StatusIndicator } from '@/components/ui/StatusIndicator';
import type { ShipState } from '@/types';

interface ShipStatusBadgeProps {
  state: ShipState;
  className?: string;
}

export function ShipStatusBadge({ state, className }: ShipStatusBadgeProps) {
  const config = {
    docked: { label: 'Docked', color: 'green' as const },
    traveling: { label: 'In Transit', color: 'amber' as const },
    combat: { label: 'Combat', color: 'red' as const },
    mining: { label: 'Mining', color: 'cyan' as const },
  }[state];

  return (
    <div className={className}>
      <StatusIndicator status={config.color} label={config.label} animate={state !== 'docked'} />
    </div>
  );
}
