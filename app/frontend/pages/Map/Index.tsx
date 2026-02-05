import { PageHeader } from '@/components/layout/PageHeader';
import { SectorMap } from '@/components/map/SectorMap';
import type { Location, Sector, Hyperlane, Ship } from '@/types';

interface MapIndexProps {
  locations: Location[];
  sectors: Sector[];
  hyperlanes: Hyperlane[];
  ships: Ship[];
}

export default function MapIndex({ locations = [], sectors = [], hyperlanes = [], ships = [] }: MapIndexProps) {
  return (
    <>
      <PageHeader
        title="Starmap"
        subtitle="Sector Cluster Alpha-9"
      />
      <SectorMap
        locations={locations}
        sectors={sectors}
        hyperlanes={hyperlanes}
        ships={ships}
      />
    </>
  );
}
