import { formatCredits } from '@/lib/formatters';
import { Panel } from '@/components/ui/Panel';

interface CreditDisplayProps {
  amount: number;
}

export function CreditDisplay({ amount }: CreditDisplayProps) {
  return (
    <Panel className="bg-gradient-to-br from-bg-surface to-bg-elevated border-l-4 border-l-accent-amber">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-header text-text-secondary mb-1">Available Credits</h3>
          <p className="text-3xl font-mono font-bold text-accent-amber drop-shadow-sm">
            {formatCredits(amount)}
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-text-muted mb-1 uppercase tracking-wider">Daily Change</div>
          <p className="text-sm font-mono text-accent-green flex items-center justify-end gap-1">
            <span>+12.5%</span>
            <svg className="w-3 h-3 fill-current" viewBox="0 0 12 12">
              <path d="M6 2L2 6h3v4h2V6h3L6 2z"/>
            </svg>
          </p>
        </div>
      </div>
    </Panel>
  );
}
