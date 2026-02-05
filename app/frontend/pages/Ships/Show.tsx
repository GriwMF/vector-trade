import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { OverviewTab } from '@/components/ships/tabs/OverviewTab';
import { CargoTab } from '@/components/ships/tabs/CargoTab';
import { MarketTab } from '@/components/ships/tabs/MarketTab';
import { UpgradesTab } from '@/components/ships/tabs/UpgradesTab';
import { NavigationTab } from '@/components/ships/tabs/NavigationTab';
import { ShipStatusBadge } from '@/components/ships/ShipStatusBadge';
import type { Ship, CargoItem, MarketOrder, Location } from '@/types';

// Icons
import { LayoutDashboard, Box, ShoppingCart, ArrowUpCircle, Map } from 'lucide-react';

interface ShipShowProps {
  ship: Ship | null;
  cargoItems: CargoItem[];
  marketOrders: MarketOrder[];
  locations: Location[];
}

export default function ShipShow({ ship, cargoItems = [], marketOrders = [], locations = [] }: ShipShowProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!ship) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-text-muted">Ship not found.</p>
      </div>
    );
  }

  const currentLocation = locations.find(l => l.id === ship.origin?.id);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, content: <OverviewTab ship={ship} currentLocation={currentLocation} /> },
    { id: 'cargo', label: 'Cargo Hold', icon: Box, content: <CargoTab ship={ship} cargoItems={cargoItems} /> },
    { id: 'market', label: 'Market', icon: ShoppingCart, content: <MarketTab ship={ship} marketOrders={marketOrders} currentLocation={currentLocation} /> },
    { id: 'upgrades', label: 'Engineering', icon: ArrowUpCircle, content: <UpgradesTab ship={ship} currentLocation={currentLocation} /> },
    { id: 'navigation', label: 'Navigation', icon: Map, content: <NavigationTab ship={ship} locations={locations} currentLocation={currentLocation} /> },
  ];

  return (
    <>
      <PageHeader
        title={ship.name}
        subtitle={`ID: ${ship.id}`}
        action={
           <div className="flex items-center gap-4">
             <ShipStatusBadge state={ship.state} />
             <Button variant="outline">Refresh Data</Button>
           </div>
        }
      />

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />
    </>
  );
}
