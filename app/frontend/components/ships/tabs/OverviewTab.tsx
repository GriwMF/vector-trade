import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import type { Ship, Location } from '@/types';

interface OverviewTabProps {
  ship: Ship;
  currentLocation?: Location;
  onNavigate?: () => void;
}

export function OverviewTab({ ship, currentLocation, onNavigate }: OverviewTabProps) {
  const isDocked = ship.state === 'docked';
  const inTransit = ship.state === 'traveling';

  const hullPercentage = ship.maxHull > 0 ? Math.round((ship.hull / ship.maxHull) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Panel title="Vessel Status">
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-bg-base rounded-lg border border-border-subtle">
            <div>
              <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Operational Status</p>
              <div className="flex items-center gap-2">
                <StatusIndicator
                  status={isDocked ? 'green' : inTransit ? 'amber' : 'red'}
                  label={isDocked ? 'Docked' : inTransit ? 'In Transit' : ship.state === 'mining' ? 'Mining' : 'Combat Alert'}
                />
              </div>
            </div>
            {isDocked && onNavigate ? (
              <Button variant="primary" onClick={onNavigate}>Plot Course</Button>
            ) : (
              <Button variant="danger" disabled>Emergency Stop</Button>
            )}
          </div>

          <div className="space-y-4">
            <ProgressBar
              value={ship.hull}
              max={ship.maxHull}
              label="Hull Integrity"
              showValue
              variant={hullPercentage < 40 ? 'red' : 'green'}
            />
            <ProgressBar
              value={ship.cargoUsed}
              max={ship.maxCargo}
              label="Cargo Capacity"
              showValue
              variant="cyan"
            />
          </div>
        </div>
      </Panel>

      <Panel title="Navigation Data">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-bg-base rounded border border-border-subtle">
              <span className="text-xs text-text-muted uppercase block mb-1">Sector</span>
              <span className="text-lg font-mono text-text-primary capitalize">
                {currentLocation?.securityLevel || 'Unknown'} Security
              </span>
            </div>
            <div className="p-3 bg-bg-base rounded border border-border-subtle">
              <span className="text-xs text-text-muted uppercase block mb-1">Location</span>
              <span className="text-lg font-mono text-text-primary">
                {ship.origin?.name || 'Deep Space'}
              </span>
            </div>
          </div>

          {inTransit && ship.destination && (
            <div className="p-4 bg-bg-elevated rounded border border-border-accent">
              <div className="flex items-center gap-2">
                <span className="text-accent-cyan animate-pulse">●</span>
                <span className="text-sm text-accent-cyan">En Route to {ship.destination.name}</span>
              </div>
              {ship.arrivalTime && (
                <div className="mt-2">
                  <ProgressBar value={50} max={100} variant="cyan" className="h-2" />
                </div>
              )}
            </div>
          )}

          {ship.state === 'mining' && (
            <div className="p-4 bg-bg-elevated rounded border border-accent-amber/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-accent-amber animate-pulse">⛏</span>
                  <span className="text-sm text-accent-amber">Mining at {ship.origin?.name}</span>
                </div>
                {ship.miningCyclesCollected > 0 && (
                  <span className="font-mono text-sm text-accent-green">{ship.miningCyclesCollected} cycles</span>
                )}
              </div>
              <p className="text-xs text-text-muted mt-2">Continues while you're away — resources auto-collect on each cycle</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="flex justify-between items-center p-2">
              <span className="text-sm text-text-secondary">Engine Output</span>
              <span className="font-mono text-text-primary">100%</span>
            </div>
            <div className="flex justify-between items-center p-2">
              <span className="text-sm text-text-secondary">Signature</span>
              <span className="font-mono text-text-primary">Low</span>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
