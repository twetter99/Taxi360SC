'use client';

import { ActiveRideFlow } from '@/components/driver/active-ride-flow';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockRides } from '@/lib/data';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

const incomingRequests = mockRides.slice(0, 3).map(r => ({ ...r, status: 'Buscando' as const }));

export default function DriverOffersPage() {
  const [rides, setRides] = useState(incomingRequests);

  const handleRideStateChange = (rideId: string, accepted: boolean) => {
    if (accepted) {
      // Keep only the accepted ride and transition its state
      setRides(prevRides =>
        prevRides
          .filter(r => r.id === rideId)
          .map(r => ({ ...r, status: 'Aceptado' }))
      );
    } else {
      // Remove the rejected ride
      setRides(prevRides => prevRides.filter(r => r.id !== rideId));
    }
  };

  const resetRides = () => {
    // This function will be called from ActiveRideFlow to reset the view
    setRides(incomingRequests);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Ofertas de Viaje</CardTitle>
          <CardDescription>Acepta un nuevo viaje para empezar.</CardDescription>
        </CardHeader>
        <CardContent>
          <AnimatePresence>
            {rides.length > 0 ? (
              <div className="space-y-4">
                {rides.map(ride => (
                  <motion.div
                    key={ride.id}
                    layout
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  >
                    <ActiveRideFlow
                      ride={ride}
                      onStateChange={handleRideStateChange}
                      onReset={resetRides}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.3 } }}
                  className="flex flex-col items-center justify-center gap-4 py-10 text-center text-muted-foreground"
              >
                  <p>No hay ofertas de viaje en este momento.</p>
                  <p className='text-xs'>La demo se reiniciará en 5 segundos...</p>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
