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
    href: '/book',
    label: 'Book a Ride',
    icon: Car,
  },
  {
    href: '/history',
    label: 'Ride History',
    icon: History,
  },
  {
    href: '/profile',
    label: 'Profile',
    icon: CircleUserRound,
  },
];

const driverNav = [
  {
    href: '/driver/dashboard',
    label: 'Dashboard',
    icon: Shield,
  },
  {
    href: '/driver/performance',
    label: 'Performance',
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
          <SidebarGroupLabel>Passenger</SidebarGroupLabel>
          <SidebarMenu>
            {passengerNav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    asChild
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
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Driver Tools</SidebarGroupLabel>
          <SidebarMenu>
            {driverNav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    asChild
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
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 md:hidden">
        <UserNav />
      </SidebarFooter>
    </>
  );
}
