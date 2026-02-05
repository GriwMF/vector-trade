import { cn } from '@/lib/cn';

interface HyperlanePathProps {
  from: { x: number; y: number };
  to: { x: number; y: number };
  highlighted: boolean;
}

export function HyperlanePath({ from, to, highlighted }: HyperlanePathProps) {
  return (
    <line
      x1={from.x}
      y1={from.y}
      x2={to.x}
      y2={to.y}
      stroke="currentColor"
      strokeWidth={highlighted ? 2 : 1}
      className={cn(
        "transition-all duration-300 pointer-events-none",
        highlighted ? "text-accent-cyan opacity-80" : "text-border-default opacity-40"
      )}
    />
  );
}
