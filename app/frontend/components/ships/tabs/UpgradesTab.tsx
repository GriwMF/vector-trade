import { useState } from 'react';
import { router } from '@inertiajs/react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { formatCredits } from '@/lib/formatters';
import { cn } from '@/lib/cn';
import type { Ship, ShipUpgrade, Location, User } from '@/types';

interface UpgradesTabProps {
  ship: Ship;
  user: User | null;
  currentLocation?: Location;
}

const CATEGORY_ICONS: Record<string, string> = {
  cargo: '📦',
  hull: '🛡️',
};

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  cargo: 'Increases maximum cargo hold capacity.',
  hull: 'Increases maximum hull integrity and repairs the added HP.',
};

export function UpgradesTab({ ship, user, currentLocation }: UpgradesTabProps) {
  const [upgradingType, setUpgradingType] = useState<string | null>(null);

  const hasShipyard = currentLocation?.hasShipyard || false;
  const credits = user?.credits ?? 0;

  const handleUpgrade = (upgrade: ShipUpgrade) => {
    if (upgradingType) return;
    setUpgradingType(upgrade.category);

    router.post(`/ships/${ship.id}/upgrade`, { upgrade_type: upgrade.category }, {
      preserveState: true,
      preserveScroll: true,
      onFinish: () => setUpgradingType(null),
    });
  };

  if (ship.state !== 'docked') {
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

  if (!hasShipyard) {
    return (
      <Panel className="p-12 text-center border-dashed border-2 border-border-subtle bg-transparent">
        <div className="mx-auto w-12 h-12 text-text-muted mb-4">
           <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        </div>
        <h3 className="text-lg font-medium text-text-primary">No Shipyard</h3>
        <p className="text-text-muted mt-2">{currentLocation?.name || 'This location'} does not have shipyard facilities. Travel to a station with a shipyard to install upgrades.</p>
      </Panel>
    );
  }

  const upgrades = ship.upgrades || [];

  return (
    <div className="space-y-6">
      {/* Credits banner */}
      <div className="flex items-center justify-between px-4 py-3 bg-bg-elevated rounded border border-border-subtle">
        <span className="text-sm text-text-secondary">Available Credits</span>
        <span className="font-mono text-lg text-accent-amber">{formatCredits(credits)}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {upgrades.map((upgrade) => {
          const canAfford = credits >= upgrade.upgradeCost;
          const isUpgrading = upgradingType === upgrade.category;
          const isDisabled = upgrade.isMaxed || !canAfford || isUpgrading || upgradingType !== null;

          return (
            <Panel key={upgrade.category} title={upgrade.name} className="flex flex-col h-full">
              <div className="flex-1 space-y-4">
                {/* Level indicator */}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-secondary uppercase text-xs tracking-wider">Level</span>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {Array.from({ length: upgrade.maxLevel }).map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            'w-2.5 h-2.5 rounded-full transition-colors',
                            i < upgrade.currentLevel
                              ? 'bg-accent-cyan'
                              : 'bg-bg-base border border-border-subtle'
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-text-muted">
                      {upgrade.currentLevel}/{upgrade.maxLevel}
                    </span>
                  </div>
                </div>

                {/* Current vs Next stat */}
                <div className="grid grid-cols-2 gap-4 p-3 bg-bg-base rounded border border-border-subtle">
                  <div>
                    <span className="block text-xs text-text-muted uppercase">Current</span>
                    <span className="text-lg font-mono text-text-primary">{upgrade.currentValue}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-text-muted uppercase">
                      {upgrade.isMaxed ? 'Max' : 'Next'}
                    </span>
                    <span className={cn(
                      'text-lg font-mono',
                      upgrade.isMaxed ? 'text-text-muted' : 'text-accent-green'
                    )}>
                      {upgrade.isMaxed ? upgrade.currentValue : upgrade.nextValue}
                      {!upgrade.isMaxed && (
                        <span className="text-xs text-text-muted ml-1">
                          (+{upgrade.nextValue - upgrade.currentValue})
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-text-muted">
                  {CATEGORY_DESCRIPTIONS[upgrade.category] || 'Improves ship capabilities.'}
                </p>
              </div>

              {/* Action area */}
              <div className="mt-6 pt-4 border-t border-border-subtle">
                {upgrade.isMaxed ? (
                  <div className="text-center py-2">
                    <span className="text-sm font-semibold text-accent-cyan uppercase tracking-wider">
                      Fully Upgraded
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs text-text-secondary">Cost</span>
                      <span className={cn(
                        'font-mono',
                        canAfford ? 'text-accent-amber' : 'text-accent-red'
                      )}>
                        {formatCredits(upgrade.upgradeCost)}
                      </span>
                    </div>
                    {!canAfford && (
                      <p className="text-xs text-accent-red mb-2">
                        Need {formatCredits(upgrade.upgradeCost - credits)} more credits
                      </p>
                    )}
                    <Button
                      fullWidth
                      variant="primary"
                      disabled={isDisabled}
                      onClick={() => handleUpgrade(upgrade)}
                    >
                      {isUpgrading ? 'Installing...' : 'Install Upgrade'}
                    </Button>
                  </>
                )}
              </div>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}
