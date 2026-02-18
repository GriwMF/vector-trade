import { useState, useMemo } from 'react';
import { cn } from '@/lib/cn';
import { StationNode } from './StationNode';
import { HyperlanePath } from './HyperlanePath';
import type { Location, Sector, Hyperlane, Ship, MarketOrder } from '@/types';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { formatCredits } from '@/lib/formatters';

interface SectorMapProps {
  locations: Location[];
  sectors: Sector[];
  hyperlanes: Hyperlane[];
  ships: Ship[];
  marketOrders: MarketOrder[];
  onLaunch?: (locationId: number) => void;
  canLaunch?: boolean;
  launchingLocationId?: number | null;
}

export function SectorMap({ locations, sectors, hyperlanes, ships, marketOrders, onLaunch, canLaunch = true, launchingLocationId = null }: SectorMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [hoveredLocationId, setHoveredLocationId] = useState<number | null>(null);

  // Build hyperlane pairs for rendering
  const hyperlanePairs = useMemo(() => {
    return hyperlanes.map(h => {
      const loc1 = locations.find(l => l.id === h.location1Id);
      const loc2 = locations.find(l => l.id === h.location2Id);
      return loc1 && loc2 ? [loc1, loc2] as [Location, Location] : null;
    }).filter((pair): pair is [Location, Location] => pair !== null);
  }, [hyperlanes, locations]);

  // Calculate sector bounds from locations
  const sectorBounds = useMemo(() => {
    return sectors.map(sector => {
      const sectorLocations = locations.filter(l => l.sectorId === sector.id);
      if (sectorLocations.length === 0) return null;

      const xs = sectorLocations.map(l => l.x);
      const ys = sectorLocations.map(l => l.y);
      const padding = 40;

      return {
        sector,
        bounds: {
          x: Math.min(...xs) - padding,
          y: Math.min(...ys) - padding,
          width: Math.max(...xs) - Math.min(...xs) + padding * 2,
          height: Math.max(...ys) - Math.min(...ys) + padding * 2,
        }
      };
    }).filter((s): s is NonNullable<typeof s> => s !== null);
  }, [sectors, locations]);

  // Group market orders by location
  const marketOrdersByLocation = useMemo(() => {
    const grouped: Record<number, MarketOrder[]> = {};
    marketOrders.forEach(order => {
      if (!grouped[order.locationId]) {
        grouped[order.locationId] = [];
      }
      grouped[order.locationId].push(order);
    });
    return grouped;
  }, [marketOrders]);

  // Find ships at selected location
  const shipsAtLocation = selectedLocation
    ? ships.filter(s => s.origin?.id === selectedLocation.id)
    : [];

  // Find market orders at selected location
  const selectedLocationMarket = selectedLocation
    ? marketOrdersByLocation[selectedLocation.id] || []
    : [];

  return (
    <div className="flex h-full gap-4">
      {/* Map Container */}
      <div className="relative flex-1 bg-bg-void rounded-lg border border-border-default overflow-hidden h-[600px]">
        {/* Grid background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.1 }}>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" className="text-accent-cyan" />
        </svg>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 p-3 bg-bg-surface/90 backdrop-blur rounded border border-border-subtle z-10">
          <div className="text-xs font-bold text-text-secondary uppercase mb-2">Security Levels</div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-green"></span>
              <span className="text-xs text-text-muted">High Security</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-amber"></span>
              <span className="text-xs text-text-muted">Medium Security</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-red"></span>
              <span className="text-xs text-text-muted">Low Security</span>
            </div>
          </div>
        </div>

        {/* Main SVG */}
        <svg
          viewBox="0 0 700 500"
          className="w-full h-full"
          onClick={() => setSelectedLocation(null)}
        >
          {/* Sector regions (Backgrounds) */}
          {sectorBounds.map(({ sector, bounds }) => (
            <g key={sector.id}>
              <rect
                x={bounds.x}
                y={bounds.y}
                width={bounds.width}
                height={bounds.height}
                rx={16}
                fill="currentColor"
                className={cn(
                  'opacity-[0.03] transition-opacity hover:opacity-[0.05]',
                  sector.securityLevel === 'high' && 'text-accent-green',
                  sector.securityLevel === 'medium' && 'text-accent-amber',
                  sector.securityLevel === 'low' && 'text-accent-red',
                )}
              />
              <text
                x={bounds.x + 16}
                y={bounds.y + 24}
                className="fill-current text-text-secondary text-[10px] font-mono uppercase tracking-widest opacity-50"
              >
                {sector.name}
              </text>
            </g>
          ))}

          {/* Hyperlanes */}
          {hyperlanePairs.map(([from, to]) => (
            <HyperlanePath
              key={`${from.id}-${to.id}`}
              from={{ x: from.x, y: from.y }}
              to={{ x: to.x, y: to.y }}
              highlighted={
                hoveredLocationId === from.id ||
                hoveredLocationId === to.id ||
                selectedLocation?.id === from.id ||
                selectedLocation?.id === to.id
              }
            />
          ))}

          {/* Locations */}
          {locations.map(location => (
            <StationNode
              key={location.id}
              location={location}
              marketOrders={marketOrdersByLocation[location.id] || []}
              isSelected={selectedLocation?.id === location.id}
              isHovered={hoveredLocationId === location.id}
              hasShip={ships.some(s => s.origin?.id === location.id)}
              onSelect={() => setSelectedLocation(location)}
              onHover={(hovered) => setHoveredLocationId(hovered ? location.id : null)}
            />
          ))}
        </svg>
      </div>

      {/* Side Panel Info */}
      <div className="w-80 shrink-0">
        {selectedLocation ? (
          <Panel title={selectedLocation.name} subtitle={selectedLocation.locationType.replace('_', ' ')}>
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">{selectedLocation.description || 'No description available.'}</p>

              <div className="space-y-2 pt-2 border-t border-border-subtle">
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Security</span>
                  <span className={cn(
                    "font-mono uppercase",
                    selectedLocation.securityLevel === 'high' ? 'text-accent-green' :
                      selectedLocation.securityLevel === 'medium' ? 'text-accent-amber' : 'text-accent-red'
                  )}>
                    {selectedLocation.securityLevel}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Services</span>
                  <div className="text-right">
                    {selectedLocation.hasShipyard && <span className="block text-accent-cyan text-xs">Shipyard</span>}
                    {selectedLocation.isMineable && <span className="block text-accent-amber text-xs">Mining Field</span>}
                    {!selectedLocation.hasShipyard && !selectedLocation.isMineable && <span className="text-text-muted text-xs">Standard Docking</span>}
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Coordinates</span>
                  <span className="font-mono text-text-primary">{selectedLocation.x}, {selectedLocation.y}</span>
                </div>
              </div>

              {shipsAtLocation.length > 0 && (
                <div className="pt-2 border-t border-border-subtle">
                  <span className="text-xs text-text-muted uppercase block mb-2">Your Ships Here</span>
                  {shipsAtLocation.map(ship => (
                    <div key={ship.id} className="text-sm text-accent-cyan">{ship.name}</div>
                  ))}
                </div>
              )}

              {/* Market Data */}
              {selectedLocationMarket.length > 0 && (
                <div className="pt-2 border-t border-border-subtle">
                  <span className="text-xs text-text-muted uppercase block mb-2">Market Prices</span>
                  <div className="space-y-1">
                    <div className="flex text-xs text-text-muted mb-1">
                      <span className="flex-1">Commodity</span>
                      <span className="w-16 text-right">Buy</span>
                      <span className="w-16 text-right">Sell</span>
                    </div>
                    {selectedLocationMarket.map(order => (
                      <div key={order.id} className="flex text-sm">
                        <span className="flex-1 text-text-primary truncate">{order.itemName}</span>
                        <span className="w-16 text-right font-mono text-accent-red">
                          {order.priceSell ? formatCredits(order.priceSell) : '—'}
                        </span>
                        <span className="w-16 text-right font-mono text-accent-green">
                          {order.priceBuy ? formatCredits(order.priceBuy) : '—'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 mt-4 border-t border-border-subtle">
                <Button
                  fullWidth
                  onClick={() => onLaunch?.(selectedLocation.id)}
                  disabled={!onLaunch || !canLaunch || (launchingLocationId !== null)}
                >
                  {launchingLocationId === selectedLocation.id ? 'Launching...' : (onLaunch ? 'Launch Ship' : 'Set Destination')}
                </Button>
                {selectedLocation.hasShipyard && (
                  <Button fullWidth variant="secondary" className="mt-2">View Shipyard</Button>
                )}
              </div>
            </div>
          </Panel>
        ) : (
          <Panel title="Sector Scan" className="h-full bg-bg-base border-dashed">
            <div className="flex flex-col items-center justify-center h-48 text-text-muted">
              <svg className="w-12 h-12 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <p className="text-sm">Select a system node to view details.</p>
            </div>
          </Panel>
        )}
      </div>
    </div>
  );
}
