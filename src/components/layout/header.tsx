'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { RoleSelector } from '../role-selector';
import { useRole } from '@/context/role-context';

const getTitleFromPathname = (pathname: string): string => {
    if (pathname.startsWith('/driver/services')) return 'Servicios Entrantes';
    if (pathname.startsWith('/driver/performance')) return 'Mi Desempeño';
    if (pathname.startsWith('/driver/dashboard')) return 'Panel del Conductor';
    if (pathname.startsWith('/user/home')) return 'Pedir un Viaje';
    if (pathname.startsWith('/user/history')) return 'Historial de Viajes';
    if (pathname.startsWith('/user/profile')) return 'Mi Perfil';
    if (pathname.startsWith('/admin/live')) return 'Mapa en Vivo';
    if (pathname.startsWith('/admin/requests')) return 'Solicitudes';
    if (pathname.startsWith('/admin/users')) return 'Gestión de Usuarios';
    if (pathname.startsWith('/admin/incidents')) return 'Incidentes y Pánico';
    if (pathname.startsWith('/admin/settings/tariffs')) return 'Tarifas y Zonas';
    if (pathname.startsWith('/admin/content')) return 'Contenido y Difusión';
    if (pathname.startsWith('/admin/i18n')) return 'Traducciones';
    if (pathname.startsWith('/admin/settings')) return 'Ajustes de la Plataforma';
    if (pathname.startsWith('/admin/audit')) return 'Auditoría';
    if (pathname.startsWith('/admin')) return 'Resumen de BackOffice';
    
    return 'Taxi360SC';
};

export function AppHeader() {
  const pathname = usePathname();
  const { isDriver } = useRole();
  const title = getTitleFromPathname(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      {!isDriver && <SidebarTrigger className="md:hidden" />}
      <h1 className="text-xl font-semibold md:text-2xl font-headline text-foreground">
        {title}
      </h1>
      <div className="ml-auto flex items-center gap-4">
        {!isDriver && <RoleSelector />}
        <div className="hidden md:block">
            <UserNav />
        </div>
      </div>
    </header>
  );
}
