import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table, TableRow, TableCell } from '@/components/ui/Table';
import { formatCredits } from '@/lib/formatters';
import type { Ship, MarketOrder, Location } from '@/types';

interface MarketTabProps {
  ship: Ship;
  marketOrders: MarketOrder[];
  currentLocation?: Location;
}

export function MarketTab({ ship, marketOrders, currentLocation }: MarketTabProps) {
  if (ship.state !== 'docked') {
    return (
      <Panel className="p-12 text-center border-dashed border-2 border-border-subtle bg-transparent">
        <div className="mx-auto w-12 h-12 text-text-muted mb-4">
           <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
        </div>
        <h3 className="text-lg font-medium text-text-primary">Market Offline</h3>
        <p className="text-text-muted mt-2">Long-range trading protocols are disabled. Dock at a station to access the local market.</p>
      </Panel>
    );
  }

  const cargoPercentage = ship.maxCargo > 0 ? Math.round((ship.cargoUsed / ship.maxCargo) * 100) : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Panel
          title={`Market: ${currentLocation?.name || ship.origin?.name}`}
          subtitle="Real-time commodity pricing"
        >
          {marketOrders.length > 0 ? (
            <Table headers={['Commodity', 'Stock', 'Buy Price', 'Sell Price', 'Action']}>
              {marketOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <span className="font-medium">{order.itemName}</span>
                  </TableCell>
                  <TableCell className="font-mono text-text-secondary">
                    {order.stock}
                  </TableCell>
                  <TableCell className="font-mono text-accent-red">
                    {order.priceBuy ? formatCredits(order.priceBuy) : '—'}
                  </TableCell>
                  <TableCell className="font-mono text-accent-green">
                     {order.priceSell ? formatCredits(order.priceSell) : '—'}
                  </TableCell>
                  <TableCell>
                     <div className="flex gap-2">
                       {order.priceSell && <Button size="sm" variant="outline">Buy</Button>}
                       {order.priceBuy && <Button size="sm" variant="outline">Sell</Button>}
                     </div>
                  </TableCell>
                </TableRow>
              ))}
            </Table>
          ) : (
            <div className="py-8 text-center text-text-muted">
              No commodities available at this location.
            </div>
          )}
        </Panel>
      </div>

      <div>
        <Panel title="Transaction Console">
          <div className="space-y-6">
            <div className="p-4 rounded bg-bg-base border border-border-default">
              <div className="text-xs text-text-muted uppercase mb-1">Selected Commodity</div>
              <div className="font-medium text-lg text-text-primary">Select an item</div>
            </div>

            <div className="space-y-4">
               <Input type="number" label="Quantity" defaultValue={0} min={0} />
               <div className="flex justify-between text-sm px-1">
                 <span className="text-text-muted">Total Cost</span>
                 <span className="font-mono text-text-primary">{formatCredits(0)}</span>
               </div>

               <div className="grid grid-cols-2 gap-3">
                 <Button variant="primary" fullWidth>Buy</Button>
                 <Button variant="secondary" fullWidth>Sell</Button>
               </div>
            </div>

            <div className="pt-4 border-t border-border-subtle">
               <div className="flex justify-between items-center">
                 <span className="text-xs text-text-secondary uppercase">Cargo Space</span>
                 <span className="text-xs font-mono text-text-primary">{ship.cargoUsed} / {ship.maxCargo}</span>
               </div>
               <div className="w-full bg-bg-elevated h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-text-secondary h-full" style={{ width: `${cargoPercentage}%` }}></div>
               </div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
