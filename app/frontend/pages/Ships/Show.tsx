import { useState, useCallback } from 'react';
import { Link, router } from '@inertiajs/react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { OverviewTab } from '@/components/ships/tabs/OverviewTab';
import { CargoTab } from '@/components/ships/tabs/CargoTab';
import { MarketTab } from '@/components/ships/tabs/MarketTab';
import { UpgradesTab } from '@/components/ships/tabs/UpgradesTab';
import { NavigationTab } from '@/components/ships/tabs/NavigationTab';
import { ShipStatusBadge } from '@/components/ships/ShipStatusBadge';
import type { Ship, CargoItem, MarketOrder, Location, User, Sector, Hyperlane } from '@/types';

// Icons
import { LayoutDashboard, Box, ShoppingCart, ArrowUpCircle, Map, ChevronRight } from 'lucide-react';

function getInitialTab(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('tab') || 'overview';
}

interface ShipShowProps {
  user: User | null;
  ship: Ship | null;
  cargoItems: CargoItem[];
  marketOrders: MarketOrder[];
  locations: Location[];
  sectors: Sector[];
  hyperlanes: Hyperlane[];
  allMarketOrders: MarketOrder[];
}

export default function ShipShow({ user, ship, cargoItems = [], marketOrders = [], locations = [], sectors = [], hyperlanes = [], allMarketOrders = [] }: ShipShowProps) {
  const [activeTab, setActiveTab] = useState(getInitialTab);

  const handleTabChange = useCallback((tabId: string) => {
    setActiveTab(tabId);
    const url = new URL(window.location.href);
    url.searchParams.set('tab', tabId);
    window.history.replaceState({}, '', url.toString());
  }, []);

  if (!ship) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-text-muted">Ship not found.</p>
      </div>
    );
  }

  const currentLocation = locations.find(l => l.id === ship.origin?.id);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, content: <OverviewTab ship={ship} currentLocation={currentLocation} onNavigate={() => handleTabChange('navigation')} /> },
    { id: 'cargo', label: 'Cargo Hold', icon: Box, content: <CargoTab ship={ship} cargoItems={cargoItems} currentLocation={currentLocation} /> },
    { id: 'market', label: 'Market', icon: ShoppingCart, content: <MarketTab ship={ship} user={user} cargoItems={cargoItems} marketOrders={marketOrders} currentLocation={currentLocation} /> },
    { id: 'upgrades', label: 'Engineering', icon: ArrowUpCircle, content: <UpgradesTab ship={ship} user={user} currentLocation={currentLocation} /> },
    { id: 'navigation', label: 'Navigation', icon: Map, content: <NavigationTab ship={ship} locations={locations} currentLocation={currentLocation} sectors={sectors} hyperlanes={hyperlanes} marketOrders={allMarketOrders} /> },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-4">
        <Link href="/ships" className="hover:text-accent-cyan transition-colors">Fleet</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-text-secondary">{ship.name}</span>
      </nav>

      <PageHeader
        title={ship.name}
        subtitle={`VT-${String(ship.id).padStart(3, '0')}`}
        action={
          <div className="flex items-center gap-4">
            <ShipStatusBadge state={ship.state} />
            <Button variant="outline" onClick={() => router.reload()}>Refresh Data</Button>
          </div>
        }
      />

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={handleTabChange}
      />
    </>
  );
}
