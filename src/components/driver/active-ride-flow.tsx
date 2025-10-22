'use client';

import { Ride, RideStatus } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Button } from '../ui/button';
import {
  AlarmClockOff,
  Check,
  Flag,
  Navigation,
  Play,
  Timer,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { MapPlaceholder } from '../map-placeholder';
import { toast } from '@/hooks/use-toast';
import { AnimatePresence, motion } from 'framer-motion';

interface ActiveRideFlowProps {
  ride: Ride;
  onStateChange: (rideId: string, accepted: boolean) => void;
  onReset: () => void;
}

export function ActiveRideFlow({
  ride,
  onStateChange,
  onReset,
}: ActiveRideFlowProps) {
  const [status, setStatus] = useState<RideStatus>(ride.status);
  const [tripTime, setTripTime] = useState(0);
  const [estimatedFare, setEstimatedFare] = useState(0);

  // Vibrate when a new offer is shown
  useEffect(() => {
    if (status === 'Buscando') {
      if ('vibrate' in navigator) {
        navigator.vibrate([200, 100, 200]);
      }
    }
  }, [status]);

  // Timer for the trip
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'En Progreso') {
      interval = setInterval(() => {
        setTripTime(prevTime => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [status]);

  // Reset demo after completion
   useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (status === 'Completado' || status === 'Cancelado') {
        timeout = setTimeout(() => {
            onReset();
        }, 5000);
    }
    return () => clearTimeout(timeout);
  }, [status, onReset]);

  const handleAccept = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(100);
    }
    onStateChange(ride.id, true);
    setStatus('Aceptado');
  };

  const handleReject = () => {
    onStateChange(ride.id, false);
  };
  
  const handleAction = (nextStatus: RideStatus) => {
    setStatus(nextStatus);

    if (nextStatus === 'Completado') {
        // Simple fare calculation: base fare + time-based fare
        const finalFare = ride.fare + (tripTime / 60) * 0.5; // €0.50 per minute
        setEstimatedFare(finalFare);
        toast({
            title: "Viaje finalizado",
            description: `La tarifa final estimada es de ${finalFare.toFixed(2)} €.`
        });
    }

    if (nextStatus === 'Cancelado') {
        toast({
            title: "Viaje cancelado",
            variant: "destructive"
        });
    }
  };

  const handleNavigate = () => {
    const destination =
      status === 'Aceptado' ? ride.origin : ride.destination;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      destination
    )}`;
    window.open(url, '_blank');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const renderContent = () => {
    switch (status) {
      case 'Buscando':
        return (
          <>
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold">€{ride.fare.toFixed(2)}</p>
                <div className="text-right">
                  <p className="text-sm font-semibold">~8 min</p>
                  <p className="text-xs text-muted-foreground">3.2 km</p>
                </div>
              </div>
              <div>
                <p className="truncate text-base font-semibold">{ride.origin}</p>
                <p className="text-sm text-muted-foreground">
                  &rarr; {ride.destination}
                </p>
              </div>
            </CardContent>
            <CardFooter className="grid grid-cols-2 p-0">
              <Button
                variant="ghost"
                className="h-14 rounded-none text-red-600 hover:bg-red-50 hover:text-red-700"
                onClick={handleReject}
              >
                <X className="mr-2" /> Rechazar
              </Button>
              <Button
                className="h-14 rounded-none bg-green-600 text-lg hover:bg-green-700"
                onClick={handleAccept}
              >
                <Check className="mr-2" /> Aceptar
              </Button>
            </CardFooter>
          </>
        );

      case 'Aceptado':
      case 'En Origen':
      case 'En Progreso':
        return (
          <>
            <CardHeader>
              <CardTitle className="font-headline">
                {status === 'Aceptado' && 'Recoger Pasajero'}
                {status === 'En Origen' && 'Esperando al Pasajero'}
                {status === 'En Progreso' && 'Viaje en Curso'}
              </CardTitle>
              <CardDescription>
                <span className="font-semibold">{ride.passenger.name}</span> -{' '}
                {ride.destination}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-40 overflow-hidden rounded-md">
                <MapPlaceholder />
              </div>
              {status === 'En Progreso' && (
                <div className="flex items-center justify-center gap-2 rounded-lg bg-muted p-4 text-center">
                  <Timer className="h-6 w-6 text-primary" />
                  <span className="text-2xl font-bold tabular-nums">
                    {formatTime(tripTime)}
                  </span>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
              <Button className="w-full" size="lg" onClick={handleNavigate}>
                <Navigation className="mr-2" /> Navegar
              </Button>
              {status === 'Aceptado' && (
                <Button
                  className="w-full"
                  variant="outline"
                  size="lg"
                  onClick={() => handleAction('En Origen')}
                >
                  <Check className="mr-2" /> He Llegado
                </Button>
              )}
              {status === 'En Origen' && (
                <div className="grid w-full grid-cols-2 gap-2">
                  <Button
                    variant="destructive"
                    onClick={() => handleAction('Cancelado')}
                  >
                    <AlarmClockOff className="mr-2" /> No-Show
                  </Button>
                  <Button onClick={() => handleAction('En Progreso')}>
                    <Play className="mr-2" /> Iniciar Viaje
                  </Button>
                </div>
              )}
              {status === 'En Progreso' && (
                <Button
                  className="w-full bg-green-600 hover:bg-green-700"
                  size="lg"
                  onClick={() => handleAction('Completado')}
                >
                  <Flag className="mr-2" /> Finalizar Viaje
                </Button>
              )}
            </CardFooter>
          </>
        );
      case 'Completado':
        return (
             <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                <Check className="h-16 w-16 text-green-500 bg-green-100 rounded-full p-2 mb-4"/>
                <h3 className="text-xl font-bold">Viaje Completado</h3>
                <p className="text-muted-foreground">Tarifa final estimada:</p>
                <p className="text-3xl font-bold">€{estimatedFare.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-4">La demo se reiniciará en 5 segundos.</p>
            </CardContent>
        )
      case 'Cancelado':
          return (
               <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                <X className="h-16 w-16 text-red-500 bg-red-100 rounded-full p-2 mb-4"/>
                <h3 className="text-xl font-bold">Viaje Cancelado</h3>
                <p className="text-xs text-muted-foreground mt-4">La demo se reiniciará en 5 segundos.</p>
            </CardContent>
          )
      default:
        return null;
    }
  };

  return (
    <Card className="overflow-hidden">
        <AnimatePresence mode="wait">
            <motion.div
                key={status}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
            >
                {renderContent()}
            </motion.div>
        </AnimatePresence>
    </Card>
  );
}
