import { PageHeader } from '@/components/layout/PageHeader';
import { Panel } from '@/components/ui/Panel';

export default function ContractsIndex() {
  return (
    <>
      <PageHeader
        title="Contracts"
        subtitle="Mission Board"
      />
      <Panel className="p-16 text-center bg-transparent border-dashed border-2 border-border-subtle">
        <h3 className="text-xl font-medium text-text-primary mb-2">Module Under Development</h3>
        <p className="text-text-muted max-w-md mx-auto">
          The Contracts system is currently being refitted by the engineering team.
          Check back in a future update for mission assignments.
        </p>
      </Panel>
    </>
  );
}
