'use client';

import { useRole, Role } from "@/context/role-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import { ChevronDown, User, Car, Shield, Home } from 'lucide-react';
import { Badge } from "./ui/badge";

const roleConfig = {
    user: { label: 'Usuario', icon: User },
    driver: { label: 'Conductor', icon: Car },
    admin: { label: 'Admin', icon: Shield },
};

export function RoleSelector() {
  const { role, setRole } = useRole();

  if (!role) return null;

  const CurrentRoleIcon = roleConfig[role].icon;

  const handleRoleChange = (newRole: Role) => {
    if (newRole) {
        setRole(newRole);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
            <Badge className="capitalize flex items-center gap-1.5">
                <CurrentRoleIcon className="h-3.5 w-3.5" />
                {roleConfig[role].label}
            </Badge>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Cambiar Rol</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleRoleChange('user')}>
          <User className="mr-2 h-4 w-4" />
          <span>Usuario</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleRoleChange('driver')}>
          <Car className="mr-2 h-4 w-4" />
          <span>Conductor</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleRoleChange('admin')}>
          <Shield className="mr-2 h-4 w-4" />
          <span>Administrador</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleRoleChange(null)}>
            <Home className="mr-2 h-4 w-4" />
            <span>Ir a Inicio</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
