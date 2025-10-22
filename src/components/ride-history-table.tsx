'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Ride } from '@/lib/types';
import { format } from 'date-fns';
import { RatingModal } from './rating-modal';
import { Star } from 'lucide-react';

interface RideHistoryTableProps {
  rides: Ride[];
  showDriver?: boolean;
}

export function RideHistoryTable({ rides, showDriver = true }: RideHistoryTableProps) {
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);

  return (
    <>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Ruta</TableHead>
              {showDriver && <TableHead>Conductor</TableHead>}
              <TableHead className="text-right">Tarifa</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead className="text-center">Acción</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rides.map((ride) => (
              <TableRow key={ride.id}>
                <TableCell className="font-medium">
                  {format(new Date(ride.date), 'dd MMM yyyy')}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span>{ride.origin}</span>
                    <span className="text-muted-foreground">a {ride.destination}</span>
                  </div>
                </TableCell>
                {showDriver && <TableCell>{ride.driver.name}</TableCell>}
                <TableCell className="text-right">
                  €{ride.fare.toFixed(2)}
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant={ride.status === 'Completado' ? 'default' : 'secondary'} className={ride.status === 'Completado' ? 'bg-green-100 text-green-800' : ''}>
                    {ride.status === 'Completado' ? 'Completado' : ride.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                  {ride.rating ? (
                     <div className="flex items-center justify-center gap-1">
                        <Star className="w-4 h-4 text-primary fill-primary" />
                        <span className="font-bold">{ride.rating}</span>
                     </div>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedRide(ride)}
                    >
                      Calificar Viaje
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <RatingModal ride={selectedRide} onClose={() => setSelectedRide(null)} />
    </>
  );
}
