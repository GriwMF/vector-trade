import { PageHeader } from '@/components/layout/PageHeader';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';

export default function SettingsIndex() {
  return (
    <>
      <PageHeader
        title="System Settings"
        subtitle="Interface and Audio Configuration"
      />
      <div className="max-w-2xl">
        <Panel title="Audio">
          <div className="space-y-4">
             <div className="flex items-center justify-between">
               <span className="text-sm text-text-primary">Master Volume</span>
               <div className="w-32 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                 <div className="w-3/4 h-full bg-accent-cyan"></div>
               </div>
             </div>
             <div className="flex items-center justify-between">
               <span className="text-sm text-text-primary">Interface Sounds</span>
               <span className="text-xs text-accent-green font-mono">ENABLED</span>
             </div>
          </div>
        </Panel>
        <div className="h-6"></div>
        <Panel title="Graphics">
           <div className="space-y-4">
             <div className="flex items-center justify-between">
               <span className="text-sm text-text-primary">High Contrast Mode</span>
               <span className="text-xs text-text-muted font-mono">DISABLED</span>
             </div>
             <div className="flex items-center justify-between">
               <span className="text-sm text-text-primary">Animations</span>
               <span className="text-xs text-accent-green font-mono">ENABLED</span>
             </div>
           </div>
        </Panel>

        <div className="mt-8 pt-6 border-t border-border-default flex justify-end gap-3">
          <Button variant="ghost">Reset Defaults</Button>
          <Button variant="primary">Save Configuration</Button>
        </div>
      </div>
    </>
  );
}
