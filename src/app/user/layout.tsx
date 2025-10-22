'use client';

import { RouteGuard } from '@/components/route-guard';
import { AppHeader } from '@/components/layout/header';
import { AppSidebarNav } from '@/components/layout/sidebar-nav';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RouteGuard allowedRoles={['user']}>
      <div className="relative mx-auto flex h-screen w-full max-w-md flex-col bg-background">
        <SidebarProvider>
          <Sidebar>
            <AppSidebarNav />
          </Sidebar>
          <SidebarInset>
            <AppHeader />
            <main className="flex-1 overflow-y-auto bg-muted/40 p-4 md:p-6 lg:p-8">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </RouteGuard>
  );
}
