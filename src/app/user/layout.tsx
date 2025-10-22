'use client';

import { RouteGuard } from '@/components/route-guard';
import { AppHeader } from '@/components/layout/header';
import { NavLink } from '@/components/driver/nav-link';
import { Car, CircleUserRound, History } from 'lucide-react';

const userNav = [
  { href: '/user/home', label: 'Pedir', icon: Car },
  { href: '/user/history', label: 'Historial', icon: History },
  { href: '/user/profile', label: 'Perfil', icon: CircleUserRound },
];

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RouteGuard allowedRoles={['user']}>
      <div className="relative mx-auto flex h-screen w-full max-w-md flex-col bg-muted/40">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 pb-8 md:p-6 lg:p-8">
          {children}
        </main>

        {/* Bottom Tab Bar */}
        <nav className="sticky bottom-0 z-40 mt-auto border-t bg-background/95 shadow-lg backdrop-blur-md">
          <div className="grid h-16 grid-cols-3 items-center justify-items-center">
            {userNav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                icon={item.icon}
              />
            ))}
          </div>
        </nav>
      </div>
    </RouteGuard>
  );
}
