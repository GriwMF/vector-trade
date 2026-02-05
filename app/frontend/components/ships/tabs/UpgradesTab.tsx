import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { formatCredits } from '@/lib/formatters';
import type { Ship, Upgrade } from '@/types';

interface UpgradesTabProps {
  ship: Ship;
}

export function UpgradesTab({ ship }: UpgradesTabProps) {
  const upgrades: Upgrade[] = [
    { id: 'u1', name: 'Reinforced Plating', category: 'hull', currentLevel: 1, maxLevel: 5, currentValue: 100, nextValue: 120, upgradeCost: 5000 },
    { id: 'u2', name: 'Expanded Hold', category: 'cargo', currentLevel: 2, maxLevel: 5, currentValue: 120, nextValue: 150, upgradeCost: 8500 },
    { id: 'u3', name: 'Ion Thrusters', category: 'engine', currentLevel: 1, maxLevel: 3, currentValue: 12, nextValue: 15, upgradeCost: 12000 },
  ];

  if (ship.status !== 'docked') {
    return (
      <Panel className="p-12 text-center border-dashed border-2 border-border-subtle bg-transparent">
        <div className="mx-auto w-12 h-12 text-text-muted mb-4">
           <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        </div>
        <h3 className="text-lg font-medium text-text-primary">Shipyard Unavailable</h3>
        <p className="text-text-muted mt-2">Upgrades can only be installed while docked at a station with shipyard facilities.</p>
      </Panel>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {upgrades.map((upgrade) => (
        <Panel key={upgrade.id} title={upgrade.name} className="flex flex-col h-full">
          <div className="flex-1 space-y-4">
             <div className="flex justify-between items-center text-sm mb-4">
               <span className="text-text-secondary uppercase text-xs">Level</span>
               <div className="flex gap-1">
                 {Array.from({ length: upgrade.maxLevel }).map((_, i) => (
                   <div
                     key={i}
                     className={`w-2 h-2 rounded-full ${i < upgrade.currentLevel ? 'bg-accent-cyan' : 'bg-bg-elevated border border-border-subtle'}`}
                   />
                 ))}
               </div>
             </div>

             <div className="grid grid-cols-2 gap-4 p-3 bg-bg-base rounded border border-border-subtle">
               <div>
                 <span className="block text-xs text-text-muted uppercase">Current</span>
                 <span className="text-lg font-mono text-text-primary">{upgrade.currentValue}</span>
               </div>
               <div className="text-right">
                 <span className="block text-xs text-text-muted uppercase">Next</span>
                 <span className="text-lg font-mono text-accent-green">{upgrade.nextValue}</span>
               </div>
             </div>

             <p className="text-xs text-text-muted">
               Increases total {upgrade.category} capacity. Installation takes 0h.
             </p>
          </div>

          <div className="mt-6 pt-4 border-t border-border-subtle">
             <div className="flex justify-between items-center mb-3">
               <span className="text-xs text-text-secondary">Cost</span>
               <span className="font-mono text-accent-amber">{formatCredits(upgrade.upgradeCost)}</span>
             </div>
             <Button fullWidth variant="primary">Install Upgrade</Button>
          </div>
        </Panel>
      ))}
    </div>
  );
}
