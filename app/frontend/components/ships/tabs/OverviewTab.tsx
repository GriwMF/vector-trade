import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { formatCredits } from '@/lib/formatters';
import type { Ship } from '@/types';

interface OverviewTabProps {
  ship: Ship;
}

export function OverviewTab({ ship }: OverviewTabProps) {
  const isDocked = ship.status === 'docked';
  const inTransit = ship.status === 'in_transit';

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
                   label={isDocked ? 'Docked' : inTransit ? 'In Transit' : 'Combat Alert'}
                 />
              </div>
            </div>
            {isDocked ? (
              <Button variant="primary">Undock Ship</Button>
            ) : (
              <Button variant="danger" disabled>Emergency Stop</Button>
            )}
          </div>

          <div className="space-y-4">
            <ProgressBar
              value={ship.stats.hull.current}
              max={ship.stats.hull.max}
              label="Hull Integrity"
              showValue
              variant={ship.stats.hull.current < 40 ? 'red' : 'green'}
            />
            <ProgressBar
              value={ship.stats.fuel.current}
              max={ship.stats.fuel.max}
              label="Fuel Reserves"
              showValue
              variant="amber"
            />
          </div>
        </div>
      </Panel>

      <Panel title="Navigation Data">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
             <div className="p-3 bg-bg-base rounded border border-border-subtle">
               <span className="text-xs text-text-muted uppercase block mb-1">Current System</span>
               <span className="text-lg font-mono text-text-primary">{ship.location.systemName}</span>
             </div>
             <div className="p-3 bg-bg-base rounded border border-border-subtle">
               <span className="text-xs text-text-muted uppercase block mb-1">Location</span>
               <span className="text-lg font-mono text-text-primary">
                 {ship.location.stationName || 'Deep Space'}
               </span>
             </div>
          </div>

          {inTransit && (
            <div className="p-4 bg-bg-elevated rounded border border-border-accent">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm text-accent-cyan">En Route to {ship.transitDestination}</span>
                <span className="font-mono text-accent-cyan animate-pulse">{ship.transitEta}</span>
              </div>
              <ProgressBar value={ship.transitProgress || 0} variant="cyan" className="h-2" />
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
