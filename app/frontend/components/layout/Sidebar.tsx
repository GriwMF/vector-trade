import { Link, usePage } from '@inertiajs/react';
import type { User } from '@/types';
import { cn } from '@/lib/cn';
import {
  LayoutDashboard,
  Rocket,
  FileText,
  Map,
  Settings,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/ships', label: 'Ships', icon: Rocket },
  { href: '/contracts', label: 'Contracts', icon: FileText, disabled: true },
  { href: '/map', label: 'Map', icon: Map },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { url, props } = usePage();
  const user = props.user as User | undefined;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-bg-base border-r border-border-default flex flex-col z-10">
      {/* Logo */}
      <div className="p-6 border-b border-border-default">
        <h1 className="text-xl font-bold tracking-wider">
          <span className="text-accent-cyan">VECTOR</span>
          <span className="text-text-primary">TRADE</span>
        </h1>
        <p className="text-xs text-text-muted mt-1 font-mono">
          TACTICAL TRADING SYSTEM v0.1
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => {
          const isActive = url.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.disabled ? '#' : item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                'text-sm font-medium',
                isActive && 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20',
                !isActive && !item.disabled && 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated',
                item.disabled && 'text-text-muted cursor-not-allowed opacity-50',
              )}
              onClick={item.disabled ? (e) => e.preventDefault() : undefined}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
              {item.disabled && (
                <span className="ml-auto text-xs bg-bg-elevated px-2 py-0.5 rounded">
                  Soon
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border-default">
        <div className="bg-bg-surface rounded-lg p-3 border border-border-subtle">
          <div className="flex items-center gap-2 text-xs text-text-muted mb-1">
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
            <span className="uppercase tracking-wide">Systems Online</span>
          </div>
          <p className="text-lg font-mono font-bold text-accent-amber drop-shadow-sm">
            ₢ {user?.credits?.toLocaleString() ?? '—'}
          </p>
          <p className="text-xs text-text-muted">Available Credits</p>
        </div>
      </div>
    </aside>
  );
}
