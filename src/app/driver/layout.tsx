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
      <div className="relative mx-auto flex h-screen w-full max-w-md flex-col bg-muted/40">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 pb-64 md:p-6 lg:p-8">
          {children}
        </main>

        {/* Floating Panic Button */}
        <div className="absolute bottom-36 right-4 z-50">
          <PanicButtonCard isFab={true} />
        </div>

        {/* Bottom Tab Bar */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 mx-auto max-w-md border-t bg-background/95 backdrop-blur-md shadow-lg">
          <div className="grid h-16 grid-cols-5 items-center justify-items-center">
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
