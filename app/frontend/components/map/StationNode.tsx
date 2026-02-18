import { cn } from '@/lib/cn';

import type { Location, MarketOrder } from '@/types';

interface StationNodeProps {
  location: Location;
  marketOrders: MarketOrder[];
  isSelected: boolean;
  isHovered: boolean;
  hasShip: boolean;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
}

export function StationNode({
  location,
  marketOrders,
  isSelected,
  isHovered,
  hasShip,
  onSelect,
  onHover,
}: StationNodeProps) {
  // Determine color based on security
  const securityColor = {
    high: '#00ff88',
    medium: '#ffb800',
    low: '#ff3d5a',
  }[location.securityLevel];

  // Determine shape/icon based on type (simplified for now as circles/squares)
  const isHub = location.locationType === 'trade_hub' || location.locationType === 'shipyard';

  return (
    <g
      transform={`translate(${location.x}, ${location.y})`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className="cursor-pointer transition-all duration-300"
      style={{
        // @ts-ignore
        '--station-color': securityColor
      }}
    >
      {/* Selection/Hover Glow Ring */}
      <circle
        r={isHub ? 12 : 8}
        fill="transparent"
        stroke="var(--station-color)"
        strokeWidth={2}
        opacity={isSelected || isHovered ? 0.6 : 0}
        className={cn(
          "transition-all duration-300",
          isSelected && "opacity-100 stroke-[3px]",
          isHovered && "opacity-80"
        )}
      />

      {/* Connection Pulse (if selected) */}
      {isSelected && (
        <circle
          r={isHub ? 20 : 16}
          fill="transparent"
          stroke="var(--station-color)"
          strokeWidth={1}
          className="animate-ping opacity-50"
        />
      )}

      {/* Ship indicator */}
      {hasShip && (
        <circle
          r={3}
          cx={isHub ? 10 : 6}
          cy={isHub ? -10 : -6}
          fill="#00d4ff"
          className="animate-pulse"
        />
      )}

      {/* Core Node */}
      {isHub ? (
        // Hubs are squares (diamonds)
        <rect
          x={-6} y={-6} width={12} height={12}
          transform="rotate(45)"
          fill="var(--color-bg-base)"
          stroke="var(--station-color)"
          strokeWidth={2}
          className={cn("transition-colors", isSelected && "fill-current text-[var(--station-color)]")}
        />
      ) : (
        // Outposts are circles
        <circle
          r={4}
          fill="var(--color-bg-base)"
          stroke="var(--station-color)"
          strokeWidth={2}
          className={cn("transition-colors", isSelected && "fill-current text-[var(--station-color)]")}
        />
      )}

      {/* Always-visible compact label */}
      <text
        y={isHub ? 22 : 16}
        textAnchor="middle"
        className="text-[9px] font-mono pointer-events-none select-none opacity-60"
        style={{ fill: 'var(--station-color)' }}
      >
        {location.name}{location.hasShipyard ? ' [S]' : ''}{location.isMineable ? ' [M]' : ''}
      </text>

      {/* Tooltip (show on hover, not when selected) */}
      {isHovered && !isSelected && (marketOrders.length > 0 || location.isMineable) && (
        <foreignObject
          x={20}
          y={-80}
          width={220}
          height={220}
          className="pointer-events-none overflow-visible"
        >
          <div className="bg-bg-surface/95 backdrop-blur border border-border-default rounded p-3 shadow-lg">
            <div className="text-xs font-bold text-text-primary mb-2 truncate">
              {location.name}
            </div>

            {/* Mining deposits */}
            {location.isMineable && location.depositResources.length > 0 && (
              <div className="mb-2">
                <div className="text-[11px] text-accent-amber mb-1">Deposits</div>
                <div className="flex flex-wrap gap-1">
                  {location.depositResources.map(resource => (
                    <span key={resource.itemType} className="text-[11px] text-text-secondary bg-bg-base px-1.5 py-0.5 rounded">
                      {resource.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Market data */}
            {marketOrders.length > 0 && (
              <>
                <div className="text-[11px] text-text-muted mb-1">
                  {marketOrders.length} commodities
                </div>
                <div className="space-y-1">
                  <div className="flex text-[11px] text-text-muted">
                    <span className="flex-1">Item</span>
                    <span className="w-14 text-right">Buy</span>
                    <span className="w-14 text-right">Sell</span>
                  </div>
                  {marketOrders.slice(0, 4).map(order => (
                    <div key={order.id} className="flex text-[11px]">
                      <span className="flex-1 text-text-secondary truncate pr-1">
                        {order.itemName}
                      </span>
                      <span className="w-14 text-right font-mono text-accent-red">
                        {order.priceSell || '—'}
                      </span>
                      <span className="w-14 text-right font-mono text-accent-green">
                        {order.priceBuy || '—'}
                      </span>
                    </div>
                  ))}
                  {marketOrders.length > 4 && (
                    <div className="text-[11px] text-text-muted text-center pt-1 italic">
                      +{marketOrders.length - 4} more
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </foreignObject>
      )}
    </g>
  );
}
