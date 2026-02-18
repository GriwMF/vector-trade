import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { cn } from '@/lib/cn';
import type { Ship, Location } from '@/types';

interface ShipCardProps {
  ship: Ship;
  locations: Location[];
}

export function ShipCard({ ship, locations }: ShipCardProps) {
  const [selectedDestination, setSelectedDestination] = useState<string>('');
  const [isLaunching, setIsLaunching] = useState(false);

  const statusConfig = {
    docked: { label: 'Docked', color: 'green' as const },
    traveling: { label: 'In Transit', color: 'amber' as const },
    combat: { label: 'In Combat', color: 'red' as const },
    mining: { label: 'Mining', color: 'cyan' as const },
  }[ship.state];

  // Get connected locations for navigation
  const currentLocation = locations.find(l => l.id === ship.origin?.id);
  const destinations = currentLocation
    ? locations.filter(l => currentLocation.connectedTo.includes(l.id))
    : [];

  const hullPercentage = ship.maxHull > 0 ? Math.round((ship.hull / ship.maxHull) * 100) : 0;
  const canLaunch = ship.state !== 'traveling' && selectedDestination && !isLaunching;

  const handleLaunch = () => {
    if (!canLaunch) return;

    setIsLaunching(true);
    router.post(`/ships/${ship.id}/launch`, {
      destination_id: selectedDestination
    }, {
      onFinish: () => {
        setIsLaunching(false);
        setSelectedDestination('');
      }
    });
  };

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
          <p className="text-sm text-text-secondary font-mono">VT-{String(ship.id).padStart(3, '0')}</p>
        </div>
        <StatusIndicator
          status={statusConfig.color}
          label={statusConfig.label}
          animate={ship.state !== 'docked'}
        />
      </div>

      {/* Location */}
      <div className="mb-4 p-2 rounded bg-bg-base border border-border-subtle">
        <span className="text-xs text-text-muted uppercase tracking-wider block mb-1">Location</span>
        <p className="text-sm font-mono text-text-primary truncate">
          {ship.origin?.name || 'Deep Space'}
        </p>
        {ship.state === 'traveling' && ship.destination && (
          <div className="mt-2 flex items-center gap-1.5 text-xs text-accent-cyan">
            <span className="animate-pulse">●</span>
            <span>En route to {ship.destination.name}</span>
          </div>
        )}
        {ship.state === 'mining' && (
          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-accent-amber">
              <span className="animate-pulse">⛏</span>
              <span>Mining at {ship.origin?.name}</span>
            </div>
            {ship.miningCyclesCollected > 0 && (
              <div className="text-xs text-text-muted font-mono pl-4">
                {ship.miningCyclesCollected} cycle{ship.miningCyclesCollected !== 1 ? 's' : ''} collected
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-2 mb-4 flex-1">
        <StatBox
          label="Cargo"
          value={`${ship.cargoUsed}/${ship.maxCargo}`}
          percentage={ship.maxCargo > 0 ? (ship.cargoUsed / ship.maxCargo) * 100 : 0}
        />
        <StatBox
          label="Hull"
          value={`${hullPercentage}%`}
          percentage={hullPercentage}
          variant={hullPercentage < 30 ? 'danger' : 'default'}
        />
      </div>

      {/* Quick Actions */}
      <div className="mt-auto space-y-3">
        {ship.state !== 'traveling' && destinations.length > 0 && (
          <div className="flex gap-2 pt-3 border-t border-border-subtle">
            <Select
              options={destinations.map(l => ({ value: String(l.id), label: l.name }))}
              placeholder="Destination..."
              className="flex-1"
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
            />
            <Button
              variant="primary"
              size="sm"
              onClick={handleLaunch}
              disabled={!canLaunch}
            >
              {isLaunching ? 'Launching...' : 'Launch'}
            </Button>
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
