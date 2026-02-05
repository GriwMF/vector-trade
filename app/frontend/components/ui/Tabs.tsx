import { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
  icon?: React.ElementType;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  const currentContent = tabs.find((t) => t.id === activeTab)?.content;

  return (
    <div className={className}>
      <div className="border-b border-border-default">
        <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onChange(tab.id)}
                className={cn(
                  'group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors',
                  isActive
                    ? 'border-accent-cyan text-accent-cyan'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-text-muted'
                )}
              >
                {Icon && (
                  <Icon
                    className={cn(
                      '-ml-0.5 mr-2 h-4 w-4',
                      isActive ? 'text-accent-cyan' : 'text-text-muted group-hover:text-text-secondary'
                    )}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
      <div className="pt-4">{currentContent}</div>
    </div>
  );
}
