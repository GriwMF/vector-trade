import { Panel } from '@/components/ui/Panel';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Link } from '@inertiajs/react';
import type { Ship } from '@/types';

interface FleetOverviewProps {
  ships: Ship[];
}

export function FleetOverview({ ships }: FleetOverviewProps) {
  const dockedCount = ships.filter(s => s.state === 'docked').length;
  const transitCount = ships.filter(s => s.state === 'traveling').length;
  const combatCount = ships.filter(s => s.state === 'combat').length;
  const miningCount = ships.filter(s => s.state === 'mining').length;

  return (
    <Panel
      title="Fleet Status"
      headerAction={
        <Link href="/ships" className="text-xs text-accent-cyan hover:underline">
          Manage Fleet →
        </Link>
      }
    >
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatusBox
          label="Total Ships"
          value={ships.length}
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
        />
        <StatusBox
          label="Active"
          value={transitCount + combatCount + miningCount}
          color="cyan"
        />
        <StatusBox
          label="Docked"
          value={dockedCount}
          color="green"
        />
        <StatusBox
          label="Alerts"
          value={combatCount}
          color={combatCount > 0 ? 'red' : 'gray'}
        />
      </div>

      <div className="mt-6 space-y-3">
        {ships.slice(0, 3).map(ship => (
          <div key={ship.id} className="flex items-center justify-between p-2 rounded bg-bg-base border border-border-subtle hover:border-border-default transition-colors">
            <div className="flex items-center gap-3">
              <StatusIndicator
                status={
                  ship.state === 'docked' ? 'green' :
                  ship.state === 'traveling' ? 'amber' :
                  ship.state === 'combat' ? 'red' : 'cyan'
                }
                animate={ship.state !== 'docked'}
              />
              <div>
                <p className="font-medium text-sm text-text-primary">{ship.name}</p>
                <p className="text-xs text-text-muted">{ship.origin?.name || 'Deep Space'}</p>
              </div>
            </div>
            <Link href={`/ships/${ship.id}`} className="text-xs font-mono text-text-secondary hover:text-accent-cyan">
              DETAILS
            </Link>
          </div>
        ))}
        {ships.length === 0 && (
          <div className="text-center py-4 text-text-muted text-sm">
            No ships in your fleet.
          </div>
        )}
      </div>
    </Panel>
  );
}

function StatusBox({ label, value, color = 'gray', icon }: { label: string, value: number, color?: string, icon?: React.ReactNode }) {
  const colorClass = {
    gray: 'text-text-secondary',
    cyan: 'text-accent-cyan',
    green: 'text-accent-green',
    red: 'text-accent-red',
    amber: 'text-accent-amber',
  }[color];

  return (
    <div className="bg-bg-base rounded p-2 md:p-3 text-center border border-border-subtle min-w-0">
      <div className={`flex justify-center mb-1.5 ${colorClass}`}>
        {icon || <span className="text-2xl md:text-xl font-mono font-bold">{value}</span>}
      </div>
      <div className="text-[10px] md:text-xs text-text-muted uppercase tracking-tighter md:tracking-wide leading-tight min-h-[1.5rem] flex items-center justify-center">{label}</div>
    </div>
  );
}
