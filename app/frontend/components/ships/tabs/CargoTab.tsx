import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Table, TableRow, TableCell } from '@/components/ui/Table';
import { Meter } from '@/components/ui/Meter';
import { mockCargoItems } from '@/data/mock/cargo';
import { formatCredits } from '@/lib/formatters';
import type { Ship } from '@/types';

interface CargoTabProps {
  ship: Ship;
}

export function CargoTab({ ship }: CargoTabProps) {
  // Mock cargo specific to this ship (subset of mock data)
  // In a real app this would come from props
  const shipCargo = mockCargoItems.slice(0, 3);
  const usedCargo = ship.stats.cargo.used;
  const maxCargo = ship.stats.cargo.max;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Panel
          title="Cargo Hold Manifest"
          headerAction={<Button variant="danger" size="sm" variant="outline">Jettison All</Button>}
        >
          <Table headers={['Item', 'Type', 'Quantity', 'Est. Value', 'Actions']}>
            {shipCargo.map((item) => (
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
                  <Button size="sm" variant="ghost" className="text-accent-red hover:text-accent-red hover:bg-red-900/20">
                    Dump
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {shipCargo.length === 0 && (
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
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Ore</span>
                  <span className="font-mono">25</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Goods</span>
                  <span className="font-mono">15</span>
                </div>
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
