'use client';

import { useEffect } from 'react';
import { useRole, Role } from '@/context/role-context';
import { useRouter, usePathname } from 'next/navigation';
import { Skeleton } from './ui/skeleton';

interface RouteGuardProps {
  children: React.ReactNode;
  allowedRoles: Role[];
}

export function RouteGuard({ children, allowedRoles }: RouteGuardProps) {
  const { role, loading } = useRole();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!role || !allowedRoles.includes(role)) {
       // Allow access to the root page for role selection
      if (pathname !== '/') {
        router.push('/');
      }
    }
  }, [role, loading, router, allowedRoles, pathname]);

  if (loading || (!role && pathname !== '/')) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className='w-full max-w-md space-y-4'>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  if (allowedRoles.includes(role) || (pathname === '/' && !role)) {
    return <>{children}</>;
  }
  
  return null;
}
