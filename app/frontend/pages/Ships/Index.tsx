import { PageHeader } from '@/components/layout/PageHeader';
import { ShipCard } from '@/components/ships/ShipCard';
import { Button } from '@/components/ui/Button';
import type { Ship, Location } from '@/types';

interface ShipsIndexProps {
  ships: Ship[];
  locations: Location[];
}

export default function ShipsIndex({ ships = [], locations = [] }: ShipsIndexProps) {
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
        {ships.map((ship) => (
          <ShipCard key={ship.id} ship={ship} locations={locations} />
        ))}
        {ships.length === 0 && (
          <div className="col-span-full text-center py-12 text-text-muted">
            No ships in your fleet. Purchase a vessel to begin trading.
          </div>
        )}
      </div>
    </>
  );
}
