'use client';
import { RouteGuard } from '@/components/route-guard';
import { AppHeader } from '@/components/layout/header';
import { NavLink } from '@/components/driver/nav-link';
import { Euro, Map, List, Power, Shield } from 'lucide-react';
import { PanicButtonCard } from '@/components/panic-button-card';

const driverNav = [
  { href: '/driver/home', label: 'Estado', icon: Power },
  { href: '/driver/explore', label: 'Explorar', icon: Map },
  { href: '/driver/offers', label: 'Ofertas', icon: List },
  { href: '/driver/earnings', label: 'Ganancias', icon: Euro },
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
        <main className="flex-1 overflow-y-auto p-4 pb-8 md:p-6 lg:p-8">
          {children}
        </main>

        {/* Floating Panic Button */}
        <div className="absolute bottom-24 right-4 z-50">
          <PanicButtonCard isFab={true} />
        </div>

        {/* Bottom Tab Bar */}
        <nav className="sticky bottom-0 z-40 mt-auto border-t bg-background/95 shadow-lg backdrop-blur-md">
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
