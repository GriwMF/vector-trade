import { useState } from 'react';
import { router } from '@inertiajs/react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table, TableRow, TableCell } from '@/components/ui/Table';
import { formatCredits } from '@/lib/formatters';
import type { Ship, MarketOrder, Location, User, CargoItem } from '@/types';

interface MarketTabProps {
  ship: Ship;
  user: User | null;
  cargoItems: CargoItem[];
  marketOrders: MarketOrder[];
  currentLocation?: Location;
}

type TransactionMode = 'buy' | 'sell';

interface SelectedTransaction {
  order: MarketOrder;
  mode: TransactionMode;
}

export function MarketTab({ ship, user, cargoItems, marketOrders, currentLocation }: MarketTabProps) {
  const [selected, setSelected] = useState<SelectedTransaction | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Helper to get cargo quantity for an item type
  const getCargoQuantity = (itemType: string): number => {
    const cargo = cargoItems.find(c => c.itemType === itemType);
    return cargo?.quantity || 0;
  };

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

  const handleSelectOrder = (order: MarketOrder, mode: TransactionMode) => {
    setSelected({ order, mode });
    setQuantity(1);
  };

  const handleConfirmTransaction = () => {
    if (!selected || quantity <= 0) return;

    setIsProcessing(true);
    const endpoint = selected.mode === 'buy' ? 'buy' : 'sell';
    
    router.post(`/ships/${ship.id}/${endpoint}`, {
      market_order_id: selected.order.id,
      quantity: quantity
    }, {
      preserveScroll: true,
      preserveState: true,
      onFinish: () => {
        setIsProcessing(false);
        setSelected(null);
        setQuantity(1);
      }
    });
  };

  // Calculate available cargo space
  const availableCargoSpace = ship.maxCargo - ship.cargoUsed;

  // Calculate max quantity based on mode and get limiting factor
  const getMaxQuantityInfo = () => {
    if (!selected) return { max: 1, limitedBy: null };
    
    if (selected.mode === 'buy') {
      const maxByCredits = user ? Math.floor(user.credits / (selected.order.priceSell || 1)) : 0;
      const maxByStock = selected.order.stock;
      const maxByCargo = Math.floor(availableCargoSpace / selected.order.volume);
      
      const max = Math.max(0, Math.min(maxByCredits, maxByStock, maxByCargo));
      
      // Determine what's limiting
      let limitedBy: 'credits' | 'stock' | 'cargo' | null = null;
      if (max === 0) {
        if (maxByCargo === 0) limitedBy = 'cargo';
        else if (maxByCredits === 0) limitedBy = 'credits';
        else if (maxByStock === 0) limitedBy = 'stock';
      }
      
      return { max, limitedBy, maxByCargo, maxByCredits, maxByStock };
    } else {
      // For sell, check ship's cargo
      return { max: getCargoQuantity(selected.order.itemType), limitedBy: null };
    }
  };

  const quantityInfo = selected ? getMaxQuantityInfo() : { max: 1, limitedBy: null };
  const getMaxQuantity = () => quantityInfo.max;

  const calculateTotal = () => {
    if (!selected) return 0;
    const price = selected.mode === 'buy' ? selected.order.priceSell : selected.order.priceBuy;
    return (price || 0) * quantity;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Panel
          title={`Market: ${currentLocation?.name || ship.origin?.name}`}
          subtitle="Real-time commodity pricing"
        >
          {marketOrders.length > 0 ? (
            <Table headers={['Commodity', 'Stock', 'In Cargo', 'You Pay', 'You Receive', 'Action']}>
              {marketOrders.map((order) => {
                const inCargo = getCargoQuantity(order.itemType);
                return (
                  <TableRow 
                    key={order.id}
                    className={selected?.order.id === order.id ? 'bg-bg-elevated' : ''}
                  >
                    <TableCell>
                      <span className="font-medium">{order.itemName}</span>
                    </TableCell>
                    <TableCell className="font-mono text-text-secondary">
                      {order.stock}
                    </TableCell>
                    <TableCell className="font-mono text-text-secondary">
                      {inCargo > 0 ? inCargo : <span className="text-text-muted">—</span>}
                    </TableCell>
                    <TableCell className="font-mono text-accent-amber">
                      {order.priceSell ? formatCredits(order.priceSell) : '—'}
                    </TableCell>
                    <TableCell className="font-mono text-accent-green">
                       {order.priceBuy ? formatCredits(order.priceBuy) : '—'}
                    </TableCell>
                    <TableCell>
                       <div className="flex gap-2">
                         {order.priceSell && (
                           <Button 
                             size="sm" 
                             variant="outline"
                             onClick={() => handleSelectOrder(order, 'buy')}
                             disabled={isProcessing}
                           >
                             Buy
                           </Button>
                         )}
                         {order.priceBuy && (
                           <Button 
                             size="sm" 
                             variant="outline"
                             onClick={() => handleSelectOrder(order, 'sell')}
                             disabled={isProcessing || inCargo === 0}
                           >
                             Sell
                           </Button>
                         )}
                       </div>
                    </TableCell>
                  </TableRow>
                );
              })}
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
            {/* Selected Item Display */}
            <div className="p-4 rounded bg-bg-base border border-border-default">
              <div className="text-xs text-text-muted uppercase mb-1">
                {selected ? `${selected.mode === 'buy' ? 'Buying' : 'Selling'}` : 'Selected Commodity'}
              </div>
              <div className="font-medium text-lg text-text-primary">
                {selected ? selected.order.itemName : 'Select an item'}
              </div>
              {selected && (
                <>
                  <div className="mt-2 text-sm text-text-secondary">
                    Price: {formatCredits(selected.mode === 'buy' ? selected.order.priceSell! : selected.order.priceBuy!)} per unit
                  </div>
                  <div className="mt-1 text-sm text-text-secondary">
                    Volume: {selected.order.volume} per unit
                  </div>
                  {selected.mode === 'sell' && (
                    <div className="mt-1 text-sm text-text-secondary">
                      In Cargo: {getCargoQuantity(selected.order.itemType)} units
                    </div>
                  )}
                  {selected.mode === 'buy' && (
                    <div className="mt-1 text-sm text-text-secondary">
                      Can fit: {Math.floor(availableCargoSpace / selected.order.volume)} units
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Transaction Form */}
            {selected ? (
              getMaxQuantity() === 0 ? (
                <div className="space-y-4">
                  <div className="p-4 rounded bg-accent-red/10 border border-accent-red/30 text-center">
                    <p className="text-sm text-accent-red">
                      {selected.mode === 'buy' 
                        ? quantityInfo.limitedBy === 'cargo'
                          ? 'Cargo hold is full'
                          : quantityInfo.limitedBy === 'credits'
                          ? 'Insufficient credits'
                          : 'Stock unavailable'
                        : 'No cargo to sell'}
                    </p>
                  </div>
                  <Button 
                    variant="secondary" 
                    fullWidth
                    onClick={() => setSelected(null)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <Input 
                      type="number" 
                      label="Quantity" 
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Math.min(getMaxQuantity(), parseInt(e.target.value) || 1)))}
                      min={1}
                      max={getMaxQuantity()}
                      disabled={isProcessing}
                    />
                    <div className="flex gap-2 mt-2">
                      <button
                        type="button"
                        className="flex-1 text-xs py-1 rounded border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-default transition-colors"
                        onClick={() => setQuantity(1)}
                        disabled={isProcessing}
                      >
                        1
                      </button>
                      <button
                        type="button"
                        className="flex-1 text-xs py-1 rounded border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-default transition-colors"
                        onClick={() => setQuantity(Math.max(1, Math.floor(getMaxQuantity() / 4)))}
                        disabled={isProcessing}
                      >
                        25%
                      </button>
                      <button
                        type="button"
                        className="flex-1 text-xs py-1 rounded border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-default transition-colors"
                        onClick={() => setQuantity(Math.max(1, Math.floor(getMaxQuantity() / 2)))}
                        disabled={isProcessing}
                      >
                        Half
                      </button>
                      <button
                        type="button"
                        className="flex-1 text-xs py-1 rounded border border-border-subtle text-accent-cyan hover:bg-accent-cyan/10 hover:border-accent-cyan/30 transition-colors"
                        onClick={() => setQuantity(getMaxQuantity())}
                        disabled={isProcessing}
                      >
                        Max
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm px-1">
                    <span className="text-text-muted">
                      {selected.mode === 'buy' ? 'Total Cost' : 'Total Revenue'}
                    </span>
                    <span className={`font-mono ${selected.mode === 'buy' ? 'text-accent-amber' : 'text-accent-green'}`}>
                      {formatCredits(calculateTotal())}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      variant="primary" 
                      fullWidth
                      onClick={handleConfirmTransaction}
                      disabled={isProcessing || quantity <= 0 || quantity > getMaxQuantity()}
                    >
                      {isProcessing ? 'Processing...' : `Confirm ${selected.mode === 'buy' ? 'Buy' : 'Sell'}`}
                    </Button>
                    <Button 
                      variant="secondary" 
                      fullWidth
                      onClick={() => setSelected(null)}
                      disabled={isProcessing}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )
            ) : (
              <div className="text-center py-8 text-text-muted text-sm">
                Click Buy or Sell on a commodity to begin trading
              </div>
            )}

            {/* User Credits */}
            {user && (
              <div className="pt-4 border-t border-border-subtle">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-text-secondary uppercase">Available Credits</span>
                  <span className="text-sm font-mono text-accent-cyan">{formatCredits(user.credits)}</span>
                </div>
              </div>
            )}

            {/* Cargo Space */}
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
