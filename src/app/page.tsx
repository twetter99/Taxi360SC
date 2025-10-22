'use client';

import { Logo } from '@/components/logo';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Shield, Car, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

const roles = [
  {
    name: 'Usuario',
    icon: User,
    role: 'user',
    path: '/user/home',
    description: 'Pide un taxi, revisa tu historial y gestiona tu perfil.',
  },
  {
    name: 'Conductor',
    icon: Car,
    role: 'driver',
    path: '/driver/home',
    description: 'Accede a tu panel, revisa tu rendimiento y gestiona tu estado.',
  },
  {
    name: 'Administrador',
    icon: Shield,
    role: 'admin',
    path: '/admin',
    description: 'Gestiona la plataforma, usuarios, taxis y tarifas.',
  },
];

export default function RoleSelectionPage() {
  const router = useRouter();

  const handleRoleSelection = (role: 'user' | 'driver' | 'admin', path: string) => {
    // In a real app, you'd set the role in a context or state management
    // and persist it (e.g., localStorage)
    console.log(`Selected role: ${role}`);
    router.push(path);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 text-center">
        <Logo />
      </div>
      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
        {roles.map((roleInfo) => (
          <Card
            key={roleInfo.role}
            className="group cursor-pointer text-center transition-all hover:border-primary hover:shadow-xl"
            onClick={() => handleRoleSelection(roleInfo.role as 'user' | 'driver' | 'admin', roleInfo.path)}
          >
            <CardHeader className="items-center">
              <div className="mb-4 rounded-full border-8 border-background bg-primary/20 p-4 transition-colors group-hover:bg-primary">
                <roleInfo.icon className="h-12 w-12 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <CardTitle className="font-headline text-2xl">
                Soy {roleInfo.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{roleInfo.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        *Sin registro por ahora – roles simulados con persistencia local.
      </p>
    </div>
  );
}
