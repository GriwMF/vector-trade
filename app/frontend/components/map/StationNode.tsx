import { cn } from '@/lib/cn';
import type { Station } from '@/types';

interface StationNodeProps {
  station: Station;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
}

export function StationNode({
  station,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: StationNodeProps) {
  // Determine color based on security
  const securityColor = {
    high: '#00ff88',
    medium: '#ffb800',
    low: '#ff3d5a',
  }[station.security];

  // Determine shape/icon based on type (simplified for now as circles/squares)
  const isHub = station.type === 'trade_hub' || station.type === 'shipyard';

  return (
    <g
      transform={`translate(${station.position.x}, ${station.position.y})`}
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

      {/* Label (only show on hover or select) */}
      <text
        y={isHub ? 24 : 18}
        textAnchor="middle"
        className={cn(
          "text-[10px] fill-current font-mono pointer-events-none transition-opacity duration-200 select-none",
          isSelected || isHovered ? "opacity-100" : "opacity-0",
          isSelected ? "font-bold" : "font-normal",
        )}
        style={{ fill: 'var(--color-text-primary)' }}
      >
        {station.name}
      </text>
    </g>
  );
}
