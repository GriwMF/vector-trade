import { useState } from 'react';
import { router } from '@inertiajs/react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Table, TableRow, TableCell } from '@/components/ui/Table';
import { Meter } from '@/components/ui/Meter';
import { formatCredits } from '@/lib/formatters';
import type { Ship, CargoItem } from '@/types';

interface CargoTabProps {
  ship: Ship;
  cargoItems: CargoItem[];
}

export function CargoTab({ ship, cargoItems }: CargoTabProps) {
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [isJettisoningAll, setIsJettisoningAll] = useState(false);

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
  );
}
