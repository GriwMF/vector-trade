import { PageHeader } from '@/components/layout/PageHeader';
import { SectorMap } from '@/components/map/SectorMap';

export default function MapIndex() {
  return (
    <>
      <PageHeader
        title="Starmap"
        subtitle="Sector Cluster Alpha-9"
      />
      <SectorMap />
    </>
  );
}
