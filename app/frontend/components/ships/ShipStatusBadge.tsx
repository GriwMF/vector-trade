import { Badge } from '@/components/ui/Badge';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import type { Ship } from '@/types';

interface ShipStatusBadgeProps {
  status: Ship.status;
  className?: string;
}

export function ShipStatusBadge({ status, className }: ShipStatusBadgeProps) {
  const config = {
    docked: { label: 'Docked', variant: 'success' as const, color: 'green' as const },
    in_transit: { label: 'In Transit', variant: 'warning' as const, color: 'amber' as const },
    in_combat: { label: 'Combat', variant: 'danger' as const, color: 'red' as const },
    mining: { label: 'Mining', variant: 'info' as const, color: 'green' as const },
  }[status];

  return (
    <div className={className}>
      <StatusIndicator status={config.color} label={config.label} animate={status !== 'docked'} />
    </div>
  );
}
