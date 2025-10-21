'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';

const getTitleFromPathname = (pathname: string): string => {
    if (pathname.startsWith('/driver/dashboard')) return 'Driver Dashboard';
    if (pathname.startsWith('/driver/performance')) return 'Performance Review';
    if (pathname.startsWith('/history')) return 'Ride History';
    if (pathname.startsWith('/profile')) return 'My Profile';
    if (pathname.startsWith('/book')) return 'Book a Ride';
    return 'Taxi360SC';
};

export function AppHeader() {
  const pathname = usePathname();
  const title = getTitleFromPathname(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-xl font-semibold md:text-2xl font-headline text-foreground">
        {title}
      </h1>
      <div className="ml-auto hidden md:block">
        <UserNav />
      </div>
    </header>
  );
}
