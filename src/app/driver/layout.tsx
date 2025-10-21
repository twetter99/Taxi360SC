'use client';

import { RouteGuard } from '@/components/route-guard';
import { AppHeader } from '@/components/layout/header';
import { AppSidebarNav } from '@/components/layout/sidebar-nav';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';

export default function DriverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RouteGuard allowedRoles={['driver']}>
      <SidebarProvider>
        <Sidebar>
          <AppSidebarNav />
        </Sidebar>
        <SidebarInset>
          <AppHeader />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </RouteGuard>
  );
}
