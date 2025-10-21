'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export type Role = 'user' | 'driver' | 'admin' | null;

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  isUser: boolean;
  isDriver: boolean;
  isAdmin: boolean;
  loading: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

const ROLE_STORAGE_KEY = 'taxi360_role';

export const RoleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<Role>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedRole = localStorage.getItem(ROLE_STORAGE_KEY) as Role;
      if (storedRole) {
        setRoleState(storedRole);
      }
    } catch (error) {
      console.error("Could not access localStorage", error);
    }
    setLoading(false);
  }, []);

  const setRole = useCallback((newRole: Role) => {
    setLoading(true);
    setRoleState(newRole);
    try {
      if (newRole) {
        localStorage.setItem(ROLE_STORAGE_KEY, newRole);
      } else {
        localStorage.removeItem(ROLE_STORAGE_KEY);
      }
    } catch (error) {
       console.error("Could not access localStorage", error);
    }

    // Redirect logic
    switch (newRole) {
        case 'user':
            router.push('/user/home');
            break;
        case 'driver':
            router.push('/driver/dashboard');
            break;
        case 'admin':
            router.push('/admin');
            break;
        default:
            router.push('/');
            break;
    }
    setLoading(false);
  }, [router]);

  const contextValue = {
    role,
    setRole,
    isUser: role === 'user',
    isDriver: role === 'driver',
    isAdmin: role === 'admin',
    loading,
  };

  return (
    <RoleContext.Provider value={contextValue}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
