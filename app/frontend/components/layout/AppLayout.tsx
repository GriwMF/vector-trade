import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { FlashMessages } from './FlashMessages';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-bg-void text-text-primary font-ui selection:bg-accent-cyan/30 selection:text-accent-cyan">
      <Sidebar />
      <FlashMessages />
      <main className="pl-64 min-h-screen">
        <div className="max-w-7xl mx-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
