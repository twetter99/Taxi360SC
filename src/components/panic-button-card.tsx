'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from './ui/button';
import { Siren } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { triggerPanicButton } from '@/app/actions';
import { mockDriver } from '@/lib/data';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface PanicButtonCardProps {
    isFab?: boolean;
}

export function PanicButtonCard({ isFab = false }: PanicButtonCardProps) {
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);

  const handlePanic = async () => {
    setIsSending(true);

    const location = await new Promise<{ latitude: number, longitude: number }>((resolve) => {
        navigator.geolocation.getCurrentPosition(
            (position) => resolve({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude
            }),
            () => resolve({ latitude: 28.4636, longitude: -16.2518 }) // Fallback to Santa Cruz center
        );
    });

    const result = await triggerPanicButton({
      driverId: mockDriver.id,
      driverName: mockDriver.name,
      taxiLicense: mockDriver.licenseNumber,
      vehiclePlate: mockDriver.vehicle.plate,
      location: location,
      emergencyContact: {
        name: 'Centro de Emergencias',
        phone: '112',
      },
    });

    setIsSending(false);

    if (result.success) {
      toast({
        title: 'Señal de Emergencia Enviada',
        description: 'Tu ubicación ha sido enviada al centro de control. La ayuda está en camino.',
        variant: 'destructive'
      });
    } else {
      toast({
        title: 'Error',
        description: result.message,
        variant: 'destructive',
      });
    }
  };

  if (isFab) {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    variant="destructive"
                    className="h-20 w-20 rounded-full shadow-2xl transform transition-transform duration-150 ease-in-out active:scale-95"
                    >
                    <div className="flex flex-col items-center justify-center">
                        <Siren className="h-8 w-8" />
                        <span className="text-xs font-bold tracking-wider">PÁNICO</span>
                    </div>
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle className='font-headline'>Confirmar Emergencia</AlertDialogTitle>
                <AlertDialogDescription>
                    Esto enviará inmediatamente tu ubicación y detalles al centro de control y a tus contactos de emergencia. ¿Estás seguro de que quieres continuar?
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel disabled={isSending}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handlePanic} disabled={isSending}>
                    {isSending ? 'Enviando...' : 'Confirmar'}
                </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
  }

  return (
    <Card className="border-destructive bg-destructive/10">
      <CardHeader>
        <CardTitle className="font-headline text-destructive">
          Asistencia de Emergencia
        </CardTitle>
        <CardDescription>
          En caso de emergencia, mantén presionado el botón de abajo.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="destructive"
              className="h-32 w-full transform transition-transform duration-150 ease-in-out active:scale-95"
            >
              <div className="flex flex-col items-center justify-center gap-2">
                <Siren className="h-10 w-10" />
                <span className="text-2xl font-bold tracking-wider">
                  PÁNICO
                </span>
              </div>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className='font-headline'>Confirmar Emergencia</AlertDialogTitle>
              <AlertDialogDescription>
                Esto enviará inmediatamente tu ubicación y detalles al centro de control y a tus contactos de emergencia. ¿Estás seguro de que quieres continuar?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isSending}>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handlePanic} disabled={isSending}>
                {isSending ? 'Enviando...' : 'Confirmar'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
}
