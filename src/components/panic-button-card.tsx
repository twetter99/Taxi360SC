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

export function PanicButtonCard() {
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
        name: 'Emergency Center',
        phone: '112',
      },
    });

    setIsSending(false);

    if (result.success) {
      toast({
        title: 'Emergency Signal Sent',
        description: 'Your location has been sent to the control center. Help is on the way.',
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

  return (
    <Card className="border-destructive bg-destructive/10">
      <CardHeader>
        <CardTitle className="font-headline text-destructive">
          Emergency Assistance
        </CardTitle>
        <CardDescription>
          In case of emergency, press and hold the button below.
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
                  PANIC
                </span>
              </div>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className='font-headline'>Confirm Emergency</AlertDialogTitle>
              <AlertDialogDescription>
                This will immediately send your location and details to the control center and your emergency contacts. Are you sure you want to proceed?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isSending}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handlePanic} disabled={isSending}>
                {isSending ? 'Sending...' : 'Confirm'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
}
