import { useState } from 'react';
import { cn } from '@/lib/cn';
import { mockStations, mockSectors } from '@/data/mock/stations';
import { StationNode } from './StationNode';
import { HyperlanePath } from './HyperlanePath';
import type { Station } from '@/types';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';

export function SectorMap() {
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [hoveredStation, setHoveredStation] = useState<string | null>(null);

  // Build hyperlane connections (deduplicated)
  const hyperlanes: Array<[Station, Station]> = [];
  const seen = new Set<string>();

  mockStations.forEach(station => {
    station.connectedTo.forEach(targetId => {
      const key = [station.id, targetId].sort().join('-');
      if (!seen.has(key)) {
        seen.add(key);
        const target = mockStations.find(s => s.id === targetId);
        if (target) {
          hyperlanes.push([station, target]);
        }
      }
    });
  });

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
          onClick={() => setSelectedStation(null)}
        >
          {/* Sector regions (Backgrounds) */}
          {mockSectors.map(sector => (
            <g key={sector.id}>
              <rect
                x={sector.bounds.x}
                y={sector.bounds.y}
                width={sector.bounds.width}
                height={sector.bounds.height}
                rx={16}
                fill="currentColor"
                className={cn(
                  'opacity-[0.03] transition-opacity hover:opacity-[0.05]',
                  sector.security === 'high' && 'text-accent-green',
                  sector.security === 'medium' && 'text-accent-amber',
                  sector.security === 'low' && 'text-accent-red',
                )}
              />
              <text
                x={sector.bounds.x + 16}
                y={sector.bounds.y + 24}
                className="fill-current text-text-secondary text-[10px] font-mono uppercase tracking-widest opacity-50"
              >
                {sector.name}
              </text>
            </g>
          ))}

          {/* Hyperlanes */}
          {hyperlanes.map(([from, to]) => (
            <HyperlanePath
              key={`${from.id}-${to.id}`}
              from={from.position}
              to={to.position}
              highlighted={
                hoveredStation === from.id ||
                hoveredStation === to.id ||
                selectedStation?.id === from.id ||
                selectedStation?.id === to.id
              }
            />
          ))}

          {/* Stations */}
          {mockStations.map(station => (
            <StationNode
              key={station.id}
              station={station}
              isSelected={selectedStation?.id === station.id}
              isHovered={hoveredStation === station.id}
              onSelect={() => setSelectedStation(station)}
              onHover={(hovered) => setHoveredStation(hovered ? station.id : null)}
            />
          ))}
        </svg>
      </div>

      {/* Side Panel Info */}
      <div className="w-80 shrink-0">
        {selectedStation ? (
          <Panel title={selectedStation.name} subtitle={`${selectedStation.type.replace('_', ' ')}`}>
            <div className="space-y-4">
               <p className="text-sm text-text-secondary">{selectedStation.description}</p>

               <div className="space-y-2 pt-2 border-t border-border-subtle">
                 <div className="flex justify-between text-sm">
                   <span className="text-text-muted">Security</span>
                   <span className={cn(
                     "font-mono uppercase",
                     selectedStation.security === 'high' ? 'text-accent-green' :
                     selectedStation.security === 'medium' ? 'text-accent-amber' : 'text-accent-red'
                   )}>
                     {selectedStation.security}
                   </span>
                 </div>
                 <div className="flex justify-between text-sm">
                   <span className="text-text-muted">Services</span>
                   <div className="text-right">
                     {selectedStation.hasShipyard && <span className="block text-accent-cyan text-xs">Shipyard</span>}
                     {selectedStation.isMinable && <span className="block text-accent-amber text-xs">Mining Field</span>}
                     {!selectedStation.hasShipyard && !selectedStation.isMinable && <span className="text-text-muted text-xs">Standard Docking</span>}
                   </div>
                 </div>
                 <div className="flex justify-between text-sm">
                   <span className="text-text-muted">System</span>
                   <span className="font-mono text-text-primary uppercase">{selectedStation.systemId}</span>
                 </div>
               </div>

               <div className="pt-4 mt-4 border-t border-border-subtle">
                 <Button fullWidth>Set Destination</Button>
                 {selectedStation.hasShipyard && (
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
