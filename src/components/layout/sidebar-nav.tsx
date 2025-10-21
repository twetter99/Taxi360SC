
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
import { Car, CircleUserRound, History, Shield, Star, LogOut } from 'lucide-react';
import { UserNav } from './user-nav';

const passengerNav = [
  {
    href: '/user/home',
    label: 'Pedir un Viaje',
    icon: Car,
  },
  {
    href: '/user/history',
    label: 'Historial de Viajes',
    icon: History,
  },
  {
    href: '/user/profile',
    label: 'Perfil',
    icon: CircleUserRound,
  },
];

const driverNav = [
  {
    href: '/driver/dashboard',
    label: 'Panel',
    icon: Shield,
  },
  {
    href: '/driver/performance',
    label: 'Desempeño',
    icon: Star,
  },
];

export function AppSidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="p-4">
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarGroup>
          <SidebarGroupLabel>Pasajero</SidebarGroupLabel>
          <SidebarMenu>
            {passengerNav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                >
                  <Link href={item.href}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Herramientas de Conductor</SidebarGroupLabel>
          <SidebarMenu>
            {driverNav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                >
                  <Link href={item.href}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 md:hidden">
        <UserNav />
      </SidebarFooter>
    </>
  );
}
