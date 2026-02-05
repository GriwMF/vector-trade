import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { OverviewTab } from '@/components/ships/tabs/OverviewTab';
import { CargoTab } from '@/components/ships/tabs/CargoTab';
import { MarketTab } from '@/components/ships/tabs/MarketTab';
import { UpgradesTab } from '@/components/ships/tabs/UpgradesTab';
import { NavigationTab } from '@/components/ships/tabs/NavigationTab';
import { mockShips } from '@/data/mock/ships';
import { ShipStatusBadge } from '@/components/ships/ShipStatusBadge';

// Icons
import { LayoutDashboard, Box, ShoppingCart, ArrowUpCircle, Map } from 'lucide-react';

export default function ShipShow({ shipId = 'ship-001' }: { shipId?: string }) {
  const ship = mockShips.find(s => s.id === shipId) || mockShips[0];
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, content: <OverviewTab ship={ship} /> },
    { id: 'cargo', label: 'Cargo Hold', icon: Box, content: <CargoTab ship={ship} /> },
    { id: 'market', label: 'Market', icon: ShoppingCart, content: <MarketTab ship={ship} /> },
    { id: 'upgrades', label: 'Engineering', icon: ArrowUpCircle, content: <UpgradesTab ship={ship} /> },
    { id: 'navigation', label: 'Navigation', icon: Map, content: <NavigationTab ship={ship} /> },
  ];

  return (
    <>
      <PageHeader
        title={ship.name}
        subtitle={`${ship.class} Class • ID: ${ship.id}`}
        action={
           <div className="flex items-center gap-4">
             <ShipStatusBadge status={ship.status} />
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
