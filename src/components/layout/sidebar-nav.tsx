'use client';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '../logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Car, CircleUserRound, History } from 'lucide-react';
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


export function AppSidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="p-4">
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-4">
          <SidebarMenu>
            {passengerNav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref legacyBehavior>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                  >
                    <a>
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </Link>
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
