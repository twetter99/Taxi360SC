
'use client';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { Logo } from '../logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    BookUser, Cog, Languages, 
    LayoutDashboard, Map, MessageSquareWarning, ShieldAlert, Users, FileText
} from 'lucide-react';
import { UserNav } from '../layout/user-nav';

const adminNav = [
  { href: '/admin', label: 'Resumen', icon: LayoutDashboard },
  { href: '/admin/live', label: 'Mapa en Vivo', icon: Map },
  { href: '/admin/requests', label: 'Solicitudes', icon: ShieldAlert },
  { href: '/admin/users', label: 'Usuarios', icon: Users },
  { href: '/admin/incidents', label: 'Incidencias', icon: MessageSquareWarning },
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
  { href: '/admin/audit', label: 'Auditoría', icon: FileText },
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
                    <Link href={item.href!}>
                        <SidebarMenuButton
                            isActive={pathname === item.href}
                        >
                            <item.icon className="h-4 w-4" />
                            <span>{item.label}</span>
                        </SidebarMenuButton>
                    </Link>
                ) : (
                    <>
                     <SidebarMenuButton
                        className='justify-between'
                        isCollapsible
                        isActive={item.subItems.some(sub => pathname.startsWith(sub.href))}
                      >
                        <div className="flex items-center gap-2">
                            <item.icon className="h-4 w-4" />
                            <span>{item.label}</span>
                        </div>
                      </SidebarMenuButton>
                      <SidebarMenuSub>
                        {item.subItems.map(subItem => (
                            <SidebarMenuSubItem key={subItem.href}>
                                <Link href={subItem.href}>
                                    <SidebarMenuSubButton isActive={pathname === subItem.href}>
                                        <subItem.icon className="h-4 w-4" />
                                        <span>{subItem.label}</span>
                                    </SidebarMenuSubButton>
                                </Link>
                            </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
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
