import { useState } from 'react';
import { router } from '@inertiajs/react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { SectorMap } from '@/components/map/SectorMap';
import { cn } from '@/lib/cn';
import type { Ship, Location, Sector, Hyperlane, MarketOrder } from '@/types';

interface NavigationTabProps {
  ship: Ship;
  locations: Location[];
  currentLocation?: Location;
  sectors: Sector[];
  hyperlanes: Hyperlane[];
  marketOrders: MarketOrder[];
}

export function NavigationTab({ ship, locations, currentLocation, sectors, hyperlanes, marketOrders }: NavigationTabProps) {
  const [launchingTo, setLaunchingTo] = useState<number | null>(null);

  const connectedLocations = currentLocation
    ? locations.filter(l => currentLocation.connectedTo.includes(l.id))
    : [];

  const canLaunch = ship.state !== 'traveling';

  const handleLaunch = (destinationId: number) => {
    if (!canLaunch || launchingTo !== null) return;

    setLaunchingTo(destinationId);
    router.post(`/ships/${ship.id}/launch`, {
      destination_id: destinationId
    }, {
      preserveState: true,
      preserveScroll: true,
      onFinish: () => setLaunchingTo(null)
    });
  };

  return (
    <div className="space-y-6">
      <SectorMap
        locations={locations}
        sectors={sectors}
        hyperlanes={hyperlanes}
        ships={[ship]}
        marketOrders={marketOrders}
        onLaunch={handleLaunch}
        canLaunch={canLaunch}
        launchingLocationId={launchingTo}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Panel title="Route Planning">
          {ship.state === 'traveling' ? (
            <div className="text-center py-8">
              <div className="text-accent-amber mb-2">Ship in transit</div>
              <p className="text-text-muted text-sm">
                En route to {ship.destination?.name || 'destination'}
              </p>
            </div>
          ) : connectedLocations.length > 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-text-secondary mb-2">Available routes from {currentLocation?.name}:</p>
              {connectedLocations.map(location => (
                <div key={location.id} className="flex items-center justify-between p-3 rounded bg-bg-base border border-border-default hover:border-accent-cyan transition-colors group">
                  <div>
                    <div className="font-medium text-text-primary group-hover:text-accent-cyan transition-colors">{location.name}</div>
                    <div className="text-xs text-text-muted capitalize">
                      {location.locationType.replace('_', ' ')} • Security: {location.securityLevel}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-xs text-text-muted">Distance</div>
                      <div className="font-mono text-sm">
                        {currentLocation ? calculateDistance(currentLocation, location).toFixed(1) : '?'} AU
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleLaunch(location.id)}
                      disabled={launchingTo !== null}
                    >
                      {launchingTo === location.id ? 'Launching...' : 'Launch'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-text-muted">
              <p>No navigational data available.</p>
            </div>
          )}
        </Panel>

        <Panel title="Current Location">
          {currentLocation ? (
            <div className="space-y-4">
              <div className="p-3 bg-bg-base rounded border border-border-subtle">
                <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Station</div>
                <div className="text-lg font-medium text-text-primary">{currentLocation.name}</div>
                <div className="text-sm text-text-secondary capitalize mt-0.5">
                  {currentLocation.locationType.replace('_', ' ')}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-bg-base rounded border border-border-subtle">
                  <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Security</div>
                  <div className={cn(
                    'text-sm font-mono font-semibold capitalize',
                    currentLocation.securityLevel === 'high' && 'text-accent-green',
                    currentLocation.securityLevel === 'medium' && 'text-accent-amber',
                    currentLocation.securityLevel === 'low' && 'text-accent-red',
                  )}>
                    {currentLocation.securityLevel}
                  </div>
                </div>
                <div className="p-3 bg-bg-base rounded border border-border-subtle">
                  <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Coordinates</div>
                  <div className="text-sm font-mono text-text-primary">
                    {currentLocation.x}, {currentLocation.y}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-bg-base rounded border border-border-subtle">
                <div className="text-xs text-text-muted uppercase tracking-wider mb-2">Facilities</div>
                <div className="flex flex-wrap gap-2">
                  {currentLocation.hasShipyard && (
                    <span className="text-xs px-2 py-1 rounded bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">Shipyard</span>
                  )}
                  {currentLocation.isMineable && (
                    <span className="text-xs px-2 py-1 rounded bg-accent-amber/10 text-accent-amber border border-accent-amber/20">Mining</span>
                  )}
                  <span className="text-xs px-2 py-1 rounded bg-bg-elevated text-text-secondary border border-border-subtle">
                    {connectedLocations.length} Route{connectedLocations.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              {currentLocation.description && (
                <p className="text-sm text-text-muted italic">{currentLocation.description}</p>
              )}
            </div>
          ) : (
            <div className="text-center py-8 text-text-muted text-sm">
              No location data available.
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}

function calculateDistance(a: Location, b: Location): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy) / 50; // Scale for display
}
