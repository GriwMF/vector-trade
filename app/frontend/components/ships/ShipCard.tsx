import { Link } from '@inertiajs/react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Meter } from '@/components/ui/Meter';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { formatCredits } from '@/lib/formatters';
import { cn } from '@/lib/cn';
import type { Ship } from '@/types';
import { mockStations } from '@/data/mock/stations';

interface ShipCardProps {
  ship: Ship;
}

export function ShipCard({ ship }: ShipCardProps) {
  const statusConfig = {
    docked: { label: 'Docked', color: 'green' as const },
    in_transit: { label: 'In Transit', color: 'amber' as const },
    in_combat: { label: 'In Combat', color: 'red' as const },
    mining: { label: 'Mining', color: 'green' as const },
  }[ship.status];

  const destinations = mockStations.filter(s => s.id !== ship.location.stationId);

  return (
    <Panel variant="bordered" className="group hover:border-border-accent transition-colors h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <Link
            href={`/ships/${ship.id}`}
            className="text-lg font-semibold text-text-primary hover:text-accent-cyan transition-colors"
          >
            {ship.name}
          </Link>
          <p className="text-sm text-text-secondary font-mono">{ship.class}</p>
        </div>
        <StatusIndicator
          status={statusConfig.color}
          label={statusConfig.label}
          animate={ship.status !== 'docked'}
        />
      </div>

      {/* Location */}
      <div className="mb-4 p-2 rounded bg-bg-base border border-border-subtle">
        <span className="text-xs text-text-muted uppercase tracking-wider block mb-1">Location</span>
        <p className="text-sm font-mono text-text-primary truncate">
          {ship.location.stationName || ship.location.systemName}
        </p>
        {ship.status === 'in_transit' && ship.transitDestination && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-text-muted mb-1">
              <span>→ {ship.transitDestination}</span>
              <span>{ship.transitEta}</span>
            </div>
            <Meter value={ship.transitProgress || 0} max={100} variant="cyan" showText={false} />
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2 mb-4 flex-1">
        <StatBox
          label="Cargo"
          value={`${ship.stats.cargo.used}/${ship.stats.cargo.max}`}
          percentage={(ship.stats.cargo.used / ship.stats.cargo.max) * 100}
        />
        <StatBox
          label="Hull"
          value={`${ship.stats.hull.current}%`}
          percentage={ship.stats.hull.current}
          variant={ship.stats.hull.current < 30 ? 'danger' : 'default'}
        />
        <StatBox
          label="Credits"
          value={formatCredits(ship.credits)}
          variant="credits"
        />
      </div>

      {/* Quick Actions */}
      <div className="mt-auto space-y-3">
        {ship.status === 'docked' && (
          <div className="flex gap-2 pt-3 border-t border-border-subtle">
            <Select
              options={destinations.map(s => ({ value: s.id, label: s.name }))}
              placeholder="Destination..."
              className="flex-1"
            />
            <Button variant="primary" size="sm">Launch</Button>
          </div>
        )}

        <Link href={`/ships/${ship.id}`} className="block">
          <Button variant="ghost" size="sm" fullWidth>
            View Console →
          </Button>
        </Link>
      </div>
    </Panel>
  );
}

function StatBox({
  label,
  value,
  percentage,
  variant = 'default'
}: {
  label: string;
  value: string;
  percentage?: number;
  variant?: 'default' | 'danger' | 'credits';
}) {
  return (
    <div className="text-center p-2 rounded bg-bg-base border border-border-subtle flex flex-col justify-center">
      <span className="text-[10px] text-text-muted uppercase tracking-wider block mb-0.5">
        {label}
      </span>
      <span className={cn(
        'text-sm font-mono font-semibold truncate',
        variant === 'danger' && 'text-accent-red',
        variant === 'credits' && 'text-accent-amber',
        variant === 'default' && 'text-text-primary',
      )}>
        {value}
      </span>
    </div>
  );
}
