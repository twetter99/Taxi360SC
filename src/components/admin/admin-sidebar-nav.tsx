'use client';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '../logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    AreaChart, BarChart, BookUser, Car, CircleUserRound, Cog, FileText, Globe, Home, Languages, 
    LayoutDashboard, Map, MessageSquareWarning, ShieldAlert, TrafficCone, Users 
} from 'lucide-react';
import { UserNav } from '../layout/user-nav';

const adminNav = [
  { href: '/admin', label: 'Resumen', icon: LayoutDashboard },
  { href: '/admin/live', label: 'Mapa en Vivo', icon: Map },
  { href: '/admin/requests', label: 'Solicitudes', icon: Car },
  { href: '/admin/users', label: 'Usuarios', icon: Users },
  { href: '/admin/incidents', label: 'Incidencias', icon: ShieldAlert },
  {
    label: 'Configuración',
    icon: Cog,
    subItems: [
        { href: '/admin/settings/tariffs', label: 'Tarifas y Zonas', icon: FileText },
        { href: '/admin/settings', label: 'Ajustes Plataforma', icon: Cog },
    ]
  },
  { href: '/admin/content', label: 'Contenido', icon: BookUser },
  { href: '/admin/i18n', label: 'Traducciones', icon: Languages },
  { href: '/admin/audit', label: 'Auditoría', icon: MessageSquareWarning },
];

export function AdminSidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="p-4">
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
          {adminNav.map((item) => (
            <SidebarMenuItem key={item.href || item.label}>
                {!item.subItems ? (
                    <SidebarMenuButton
                        asChild
                        isActive={pathname === item.href}
                    >
                        <Link href={item.href!}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                        </Link>
                    </SidebarMenuButton>
                ) : (
                    <>
                     <SidebarMenuButton
                        className='justify-between'
                        isActive={item.subItems.some(sub => pathname.startsWith(sub.href))}
                      >
                        <div className="flex items-center gap-2">
                            <item.icon className="h-4 w-4" />
                            <span>{item.label}</span>
                        </div>
                      </SidebarMenuButton>
                    </>
                )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 md:hidden">
        <UserNav />
      </SidebarFooter>
    </>
  );
}
