'use client';

import { RouteGuard } from '@/components/route-guard';
import { AppHeader } from '@/components/layout/header';
import { AdminSidebarNav } from '@/components/admin/admin-sidebar-nav';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RouteGuard allowedRoles={['admin']}>
      <SidebarProvider>
        <Sidebar>
          <AdminSidebarNav />
        </Sidebar>
        <SidebarInset>
          <AppHeader />
          <main className="flex-1 overflow-y-auto bg-muted/40 p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </RouteGuard>
  );
}
