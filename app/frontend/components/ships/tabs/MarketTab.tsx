import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table, TableRow, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { mockMarketListings } from '@/data/mock/market';
import { formatCredits } from '@/lib/formatters';
import type { Ship } from '@/types';

interface MarketTabProps {
  ship: Ship;
}

export function MarketTab({ ship }: MarketTabProps) {
  if (ship.status !== 'docked') {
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Panel
          title={`Market: ${ship.location.stationName}`}
          subtitle="Real-time commodity pricing"
        >
          <Table headers={['Commodity', 'Supply/Demand', 'Buy Price', 'Sell Price', 'Action']}>
            {mockMarketListings.map((item) => (
              <TableRow key={item.itemId}>
                <TableCell>
                  <span className="font-medium">{item.itemName}</span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <SupplyBadge level={item.supply} type="supply" />
                    <SupplyBadge level={item.demand} type="demand" />
                  </div>
                </TableCell>
                <TableCell className="font-mono text-accent-red">
                  {formatCredits(item.buyPrice)}
                </TableCell>
                <TableCell className="font-mono text-accent-green">
                   {formatCredits(item.sellPrice)}
                </TableCell>
                <TableCell>
                   <div className="flex gap-2">
                     <Button size="sm" variant="outline">Buy</Button>
                     <Button size="sm" variant="outline">Sell</Button>
                   </div>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </Panel>
      </div>

      <div>
        <Panel title="Transaction Console">
          <div className="space-y-6">
            <div className="p-4 rounded bg-bg-base border border-border-default">
              <div className="text-xs text-text-muted uppercase mb-1">Selected Commodity</div>
              <div className="font-medium text-lg text-text-primary">Titanium Ore</div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="text-text-secondary">Station Sells:</span>
                <span className="font-mono text-accent-red">{formatCredits(45)}</span>
              </div>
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
                 <span className="text-xs font-mono text-text-primary">45 / 120</span>
               </div>
               <div className="w-full bg-bg-elevated h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-text-secondary h-full w-[37%]"></div>
               </div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function SupplyBadge({ level, type }: { level: string, type: 'supply' | 'demand' }) {
  const colors = {
    high: 'text-accent-green bg-green-900/20 border-green-900/30',
    medium: 'text-accent-amber bg-amber-900/20 border-amber-900/30',
    low: 'text-accent-red bg-red-900/20 border-red-900/30',
    abundant: 'text-accent-green bg-green-900/20 border-green-900/30',
    moderate: 'text-accent-amber bg-amber-900/20 border-amber-900/30',
    scarce: 'text-accent-red bg-red-900/20 border-red-900/30',
  };

  // @ts-ignore - quick map lookup
  const colorClass = colors[level] || 'text-text-muted';
  const label = type === 'supply' ? `S: ${level}` : `D: ${level}`;

  return (
    <span className={`text-[10px] px-1.5 py-0.5 rounded border uppercase tracking-wider ${colorClass}`}>
      {label}
    </span>
  );
}
