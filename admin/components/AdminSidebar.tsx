'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Home, Wrench, FolderTree, Megaphone, Plug,
  Rocket, Smartphone, Users, Settings, LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { signOut } from '@/lib/auth';

const navItems = [
  { group: 'KONTEN', items: [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/home-builder', label: 'Home Builder', icon: Home },
    { href: '/tools', label: 'Tools Manager', icon: Wrench },
    { href: '/categories', label: 'Categories', icon: FolderTree },
    { href: '/announcements', label: 'Announcements', icon: Megaphone },
  ]},
  { group: 'SISTEM', items: [
    { href: '/api-manager', label: 'API Manager', icon: Plug },
    { href: '/config-publish', label: 'Config Publish', icon: Rocket },
    { href: '/versions', label: 'Versions', icon: Smartphone },
  ]},
  { group: 'USER', items: [
    { href: '/users', label: 'Users', icon: Users },
  ]},
  { group: 'LAINNYA', items: [
    { href: '/settings', label: 'Settings', icon: Settings },
  ]},
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-card h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">N</div>
          <div>
            <div className="font-bold">NDRATIK</div>
            <div className="text-xs text-muted-foreground">Admin Panel</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        {navItems.map((group) => (
          <div key={group.group} className="mb-6">
            <div className="text-xs font-semibold text-muted-foreground mb-2 px-2">{group.group}</div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                      active
                        ? 'bg-primary text-primary-foreground font-medium'
                        : 'hover:bg-accent hover:text-accent-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="p-4 border-t">
        <button
          onClick={() => signOut()}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-destructive hover:bg-destructive/10 w-full"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
