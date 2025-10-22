'use client';

import { RouteGuard } from '@/components/route-guard';
import { AppHeader } from '@/components/layout/header';
import { NavLink } from '@/components/driver/nav-link';
import { Power, Map, List, DollarSign, Shield } from 'lucide-react';
import { PanicButtonCard } from '@/components/panic-button-card';

const driverNav = [
  { href: '/driver/home', label: 'Estado', icon: Power },
  { href: '/driver/explore', label: 'Explorar', icon: Map },
  { href: '/driver/offers', label: 'Ofertas', icon: List },
  { href: '/driver/earnings', label: 'Ganancias', icon: DollarSign },
  { href: '/driver/safety', label: 'Seguridad', icon: Shield },
];

export default function DriverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RouteGuard allowedRoles={['driver']}>
      <div className="flex h-screen flex-col bg-muted/40">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 pb-44 md:p-6 lg:p-8 mx-auto w-full max-w-md">
          {children}
        </main>
        
        {/* Floating Panic Button */}
        <div className="fixed bottom-36 right-4 z-50">
            <PanicButtonCard isFab={true} />
        </div>

        {/* Bottom Tab Bar */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background shadow-t">
          <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-center justify-items-center">
            {driverNav.map((item) => (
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
