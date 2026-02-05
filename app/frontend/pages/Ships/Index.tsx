import { PageHeader } from '@/components/layout/PageHeader';
import { ShipCard } from '@/components/ships/ShipCard';
import { Button } from '@/components/ui/Button';
import { mockShips } from '@/data/mock/ships';

export default function ShipsIndex() {
  return (
    <>
      <PageHeader
        title="Fleet Management"
        subtitle="Active vessels and status monitoring"
        action={
          <Button variant="secondary" disabled>
             + Purchase Vessel
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockShips.map((ship) => (
          <ShipCard key={ship.id} ship={ship} />
        ))}
      </div>
    </>
  );
}
