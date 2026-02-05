import { PageHeader } from '@/components/layout/PageHeader';
import { CreditDisplay } from '@/components/dashboard/CreditDisplay';
import { FleetOverview } from '@/components/dashboard/FleetOverview';
import { Panel } from '@/components/ui/Panel';
import type { User, Ship } from '@/types';

interface DashboardIndexProps {
  user: User | null;
  ships: Ship[];
}

export default function DashboardIndex({ user, ships = [] }: DashboardIndexProps) {
  return (
    <>
      <PageHeader
        title="Command Dashboard"
        subtitle={`Welcome back, ${user?.name || 'Commander'}. System status nominal.`}
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Key Stats */}
        <div className="xl:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CreditDisplay amount={user?.credits || 0} />
            <Panel title="Market Index">
              <div className="h-full flex flex-col justify-center">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-text-secondary">Global Trade Volume</span>
                  <span className="font-mono text-accent-cyan">2.4M ₢</span>
                </div>
                <div className="w-full bg-bg-elevated h-1.5 rounded-full overflow-hidden">
                  <div className="bg-accent-cyan h-full w-3/4 shadow-[0_0_8px_rgba(0,212,255,0.4)]"></div>
                </div>
                <div className="mt-4 text-xs text-text-muted text-center">
                  Market trends stabilized in Central Hub sector.
                </div>
              </div>
            </Panel>
          </div>

          {/* Recent Activity Mock */}
          <Panel title="Comms Log">
             <ul className="space-y-0 divide-y divide-border-subtle">
               {[
                 { time: '09:42', source: 'Nexus Prime', msg: 'Transfer complete: 24,850 credits received.', type: 'success' },
                 { time: '08:15', source: 'Fleet Command', msg: 'Ship "Iron Merchant" departed for Refinery Alpha.', type: 'info' },
                 { time: '04:30', source: 'System Alert', msg: 'Pirate activity reported in Gamma Draconis.', type: 'warning' },
               ].map((log, i) => (
                 <li key={i} className="py-3 flex gap-4 text-sm">
                   <span className="font-mono text-text-muted shrink-0">{log.time}</span>
                   <span className="font-semibold text-text-secondary shrink-0 w-32">{log.source}</span>
                   <span className={log.type === 'warning' ? 'text-accent-amber' : 'text-text-primary'}>
                     {log.msg}
                   </span>
                 </li>
               ))}
             </ul>
          </Panel>
        </div>

        {/* Right Column - Fleet & Status */}
        <div className="space-y-6">
          <FleetOverview ships={ships} />

          <Panel title="System Status" subtitle="Cluster Alpha-9">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Network Latency</span>
                <span className="font-mono text-accent-green text-sm">24ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Database Integrity</span>
                <span className="font-mono text-accent-green text-sm">100%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Active Contracts</span>
                <span className="font-mono text-text-primary text-sm">0</span>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
