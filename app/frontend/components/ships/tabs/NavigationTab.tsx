import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { mockStations } from '@/data/mock/stations';
import { Ship } from '@/types';

interface NavigationTabProps {
  ship: Ship;
}

export function NavigationTab({ ship }: NavigationTabProps) {
  const currentStation = mockStations.find(s => s.id === ship.location.stationId);
  const connectedStations = currentStation
    ? mockStations.filter(s => currentStation.connectedTo.includes(s.id))
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Panel title="Route Planning">
        {connectedStations.length > 0 ? (
          <div className="space-y-4">
            <p className="text-sm text-text-secondary mb-2">Available routes from {currentStation?.name}:</p>
            {connectedStations.map(station => (
              <div key={station.id} className="flex items-center justify-between p-3 rounded bg-bg-base border border-border-default hover:border-accent-cyan transition-colors group">
                 <div>
                   <div className="font-medium text-text-primary group-hover:text-accent-cyan transition-colors">{station.name}</div>
                   <div className="text-xs text-text-muted capitalize">{station.type} • Security: {station.security}</div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="text-right">
                       <div className="text-xs text-text-muted">Distance</div>
                       <div className="font-mono text-sm">2.4 AU</div>
                    </div>
                    {ship.status === 'docked' && (
                       <Button size="sm" variant="secondary">Set Course</Button>
                    )}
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

      <Panel title="Sector Preview">
         <div className="aspect-video bg-bg-void rounded border border-border-subtle flex items-center justify-center relative overflow-hidden">
            {/* Grid background */}
            <div className="absolute inset-0 opacity-20"
                 style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>

            <div className="text-center">
               <p className="text-text-muted text-sm">Interactive Map Module</p>
               <p className="text-xs text-text-muted opacity-60 mt-1">Visit Map Tab for Full View</p>
            </div>
         </div>
         <div className="mt-4 p-3 bg-bg-elevated rounded text-xs text-text-secondary font-mono">
            COORD: {currentStation?.position.x || 0}, {currentStation?.position.y || 0}
            <br/>
            SECTOR: {ship.location.systemName}
         </div>
      </Panel>
    </div>
  );
}
