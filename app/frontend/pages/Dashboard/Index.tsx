import { PageHeader } from '@/components/layout/PageHeader';
import { CreditDisplay } from '@/components/dashboard/CreditDisplay';
import { FleetOverview } from '@/components/dashboard/FleetOverview';
import { Panel } from '@/components/ui/Panel';
import { cn } from '@/lib/cn';
import type { User, Ship, ActivityLog } from '@/types';

interface DashboardIndexProps {
  user: User | null;
  ships: Ship[];
  activityLogs: ActivityLog[];
}

function getLogStyle(log: ActivityLog): { dot: string; text: string; row: string } {
  const msg = log.message.toLowerCase();

  if (msg.startsWith('arrived')) {
    return { dot: 'bg-text-muted', text: 'text-text-muted', row: '' };
  }
  if (msg.startsWith('purchased')) {
    return { dot: 'bg-accent-amber', text: 'text-accent-amber', row: '' };
  }
  if (msg.startsWith('sold')) {
    return { dot: 'bg-accent-green', text: 'text-accent-green', row: '' };
  }
  if (msg.startsWith('jettisoned')) {
    return { dot: 'bg-accent-red', text: 'text-accent-red', row: '' };
  }

  // Fallback by severity
  if (log.severity === 'danger') return { dot: 'bg-accent-red', text: 'text-accent-red', row: '' };
  if (log.severity === 'warning') return { dot: 'bg-accent-amber', text: 'text-accent-amber', row: '' };
  if (log.severity === 'success') return { dot: 'bg-accent-green', text: 'text-accent-green', row: '' };
  return { dot: 'bg-text-muted', text: 'text-text-secondary', row: '' };
}

export default function DashboardIndex({ user, ships = [], activityLogs = [] }: DashboardIndexProps) {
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

          {/* Activity Log */}
          <Panel title="Comms Log">
             <ul className="space-y-0 divide-y divide-border-subtle">
               {activityLogs.length > 0 ? (
                 activityLogs.map((log) => {
                   const style = getLogStyle(log);
                   return (
                     <li key={log.id} className={cn('py-3 flex items-center gap-3 text-sm', style.row)}>
                       <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', style.dot)} />
                       <span className="font-mono text-text-muted shrink-0">{log.time}</span>
                       <span className="font-semibold text-text-secondary shrink-0 w-32 truncate">{log.source}</span>
                       <span className={style.text}>
                         {log.message}
                       </span>
                     </li>
                   );
                 })
               ) : (
                 <li className="py-3 text-sm text-text-muted text-center">
                   No activity recorded yet.
                 </li>
               )}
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
