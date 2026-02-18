import { useState, useEffect, useCallback, useRef } from 'react';
import { router } from '@inertiajs/react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Table, TableRow, TableCell } from '@/components/ui/Table';
import { Meter } from '@/components/ui/Meter';
import { formatCredits } from '@/lib/formatters';
import type { Ship, CargoItem, Location } from '@/types';

interface CargoTabProps {
  ship: Ship;
  cargoItems: CargoItem[];
  currentLocation?: Location;
}

export function CargoTab({ ship, cargoItems, currentLocation }: CargoTabProps) {
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [isJettisoningAll, setIsJettisoningAll] = useState(false);
  const [isMining, setIsMining] = useState(false);
  const [isStopping, setIsStopping] = useState(false);
  const [miningCountdown, setMiningCountdown] = useState<number | null>(null);
  const autoCollectFired = useRef(false);

  const isMiningState = ship.state === 'mining';
  const isMineable = currentLocation?.isMineable ?? false;

  // Reset auto-collect guard when arrivalTime changes (new cycle started)
  useEffect(() => {
    autoCollectFired.current = false;
  }, [ship.arrivalTime]);

  // Mining countdown timer + auto-collect
  useEffect(() => {
    if (!isMiningState || !ship.arrivalTime) {
      setMiningCountdown(null);
      return;
    }

    const updateCountdown = () => {
      const remaining = Math.max(0, Math.ceil((new Date(ship.arrivalTime!).getTime() - Date.now()) / 1000));
      setMiningCountdown(remaining);

      // Auto-collect when timer hits 0 — server handles batch catch-up
      if (remaining <= 0 && !autoCollectFired.current) {
        autoCollectFired.current = true;
        router.post(`/ships/${ship.id}/complete_mining`, {}, {
          preserveScroll: true,
          onFinish: () => {
            setTimeout(() => {
              autoCollectFired.current = false;
            }, 1500);
          },
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 250);
    return () => clearInterval(interval);
  }, [isMiningState, ship.arrivalTime, ship.id]);

  const handleStartMining = useCallback(() => {
    setIsMining(true);
    router.post(`/ships/${ship.id}/mine`, {}, {
      preserveScroll: true,
      onFinish: () => setIsMining(false),
    });
  }, [ship.id]);

  const handleStopMining = useCallback(() => {
    setIsStopping(true);
    router.post(`/ships/${ship.id}/stop_mining`, {}, {
      preserveScroll: true,
      onFinish: () => setIsStopping(false),
    });
  }, [ship.id]);

  const handleDump = (item: CargoItem) => {
    if (!window.confirm(`Jettison ${item.quantity}x ${item.name}? This cannot be undone.`)) return;
    setProcessingId(item.id);
    router.post(`/ships/${ship.id}/jettison`, { cargo_item_id: item.id }, {
      preserveState: true,
      preserveScroll: true,
      onFinish: () => setProcessingId(null),
    });
  };

  const handleJettisonAll = () => {
    if (!window.confirm('Jettison ALL cargo? This will permanently destroy everything in the hold.')) return;
    setIsJettisoningAll(true);
    router.post(`/ships/${ship.id}/jettison_all`, {}, {
      preserveState: true,
      preserveScroll: true,
      onFinish: () => setIsJettisoningAll(false),
    });
  };
  const usedCargo = ship.cargoUsed;
  const maxCargo = ship.maxCargo;

  // Group cargo by category for breakdown
  const cargoByCategory = cargoItems.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.totalVolume;
    return acc;
  }, {} as Record<string, number>);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Panel
            title="Cargo Hold Manifest"
            headerAction={
              <Button
                size="sm"
                variant="outline"
                onClick={handleJettisonAll}
                disabled={cargoItems.length === 0 || isJettisoningAll}
                className="text-accent-red hover:text-accent-red hover:bg-red-900/20"
              >
                {isJettisoningAll ? 'Jettisoning...' : 'Jettison All'}
              </Button>
            }
          >
            <Table headers={['Item', 'Type', 'Quantity', 'Est. Value', 'Actions']}>
              {cargoItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>
                    <span className="text-xs uppercase bg-bg-base px-2 py-1 rounded border border-border-subtle text-text-secondary">
                      {item.category}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono">{item.quantity}</TableCell>
                  <TableCell className="font-mono text-text-secondary">
                    {formatCredits(item.unitValue * item.quantity)}
                  </TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-accent-red hover:text-accent-red hover:bg-red-900/20"
                      onClick={() => handleDump(item)}
                      disabled={processingId === item.id}
                    >
                      {processingId === item.id ? 'Dumping...' : 'Dump'}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {cargoItems.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-text-muted py-8">
                    Cargo hold is empty.
                  </TableCell>
                </TableRow>
              )}
            </Table>
          </Panel>
        </div>

        <div>
          <Panel title="Storage Capacity">
            <div className="text-center py-6">
              <div className="text-4xl font-mono font-bold text-text-primary mb-2">
                {usedCargo}<span className="text-text-muted text-2xl">/{maxCargo}</span>
              </div>
              <p className="text-xs text-text-secondary uppercase tracking-widest mb-6">Units Used</p>

              <div className="bg-bg-base p-4 rounded-lg border border-border-subtle">
                <Meter
                  value={usedCargo}
                  max={maxCargo}
                  variant={usedCargo > maxCargo * 0.9 ? 'danger' : 'cyan'}
                  className="mb-2"
                />
                <div className="flex justify-between text-xs text-text-muted mt-2">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>

              <div className="mt-6 text-left">
                <h4 className="text-xs font-bold text-text-secondary uppercase mb-3">Contents Breakdown</h4>
                <div className="space-y-2">
                  {Object.entries(cargoByCategory).map(([category, volume]) => (
                    <div key={category} className="flex justify-between text-sm">
                      <span className="text-text-muted capitalize">{category}</span>
                      <span className="font-mono">{volume}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Empty Space</span>
                    <span className="font-mono text-accent-green">{maxCargo - usedCargo}</span>
                  </div>
                </div>
              </div>
            </div>
          </Panel>
        </div>
      </div>

      {/* Mining Operations Panel */}
      {(isMineable || isMiningState) && (
        <div className="mt-6">
          <Panel title="Mining Operations" subtitle={currentLocation ? `${currentLocation.name} deposits` : undefined}>
            <div className="space-y-4">
              {/* Deposit resources list */}
              {currentLocation?.depositResources && currentLocation.depositResources.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-text-secondary uppercase mb-2">Available Resources</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentLocation.depositResources.map((resource) => (
                      <span
                        key={resource.itemType}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-bg-base border border-border-subtle text-sm"
                      >
                        <span className="w-2 h-2 rounded-full bg-accent-amber" />
                        <span className="text-text-primary">{resource.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Mining state: countdown + cycle info */}
              {isMiningState && miningCountdown !== null && (
                <div className="bg-bg-base rounded-lg border border-border-subtle p-4">
                  {/* Cycles collected banner */}
                  {ship.miningCyclesCollected > 0 && (
                    <div className="mb-3 px-3 py-2 rounded bg-accent-green/10 border border-accent-green/20 text-sm text-accent-green flex items-center gap-2">
                      <span className="font-mono font-bold">{ship.miningCyclesCollected}</span>
                      <span>cycle{ship.miningCyclesCollected !== 1 ? 's' : ''} collected{ship.miningCyclesCollected > 1 ? ' (including offline)' : ''}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">Mining in progress...</p>
                      <p className="text-xs text-text-muted mt-1">Continues while you're away</p>
                    </div>
                    <div className="text-right">
                      {miningCountdown > 0 ? (
                        <div className="font-mono text-2xl text-accent-amber">{miningCountdown}s</div>
                      ) : (
                        <div className="font-mono text-lg text-accent-green animate-pulse">Collecting...</div>
                      )}
                    </div>
                  </div>

                  {/* Progress bar */}
                  {ship.arrivalTime && (
                    <div className="mt-3 w-full bg-bg-elevated rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-linear"
                        style={{
                          width: `${Math.min(100, miningCountdown <= 0 ? 100 : Math.max(0, (1 - miningCountdown / ship.miningCycleDuration) * 100))}%`,
                          backgroundColor: miningCountdown <= 0 ? 'var(--color-accent-green)' : 'var(--color-accent-amber)',
                        }}
                      />
                    </div>
                  )}

                  {/* Stop mining button */}
                  <div className="mt-3">
                    <Button
                      fullWidth
                      variant="danger"
                      onClick={handleStopMining}
                      disabled={isStopping}
                    >
                      {isStopping ? 'Stopping...' : 'Stop Mining'}
                    </Button>
                  </div>
                </div>
              )}

              {/* Start mining button (only when docked at mineable location) */}
              {ship.state === 'docked' && isMineable && (
                <Button
                  fullWidth
                  variant="primary"
                  onClick={handleStartMining}
                  disabled={isMining || usedCargo >= maxCargo}
                >
                  {isMining ? 'Starting...' : usedCargo >= maxCargo ? 'Cargo Hold Full' : 'Start Mining'}
                </Button>
              )}
            </div>
          </Panel>
        </div>
      )}
    </>
  );
}
