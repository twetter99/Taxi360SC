'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Accessibility,
  Calendar as CalendarIcon,
  Car,
  Clock,
  Dog,
  Leaf,
  MapPin,
  Users,
  Wallet,
} from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { RideStatus } from './ride-status';

export function BookingPanel() {
  const [date, setDate] = useState<Date>();
  const [isBooking, setIsBooking] = useState(true);

  if (!isBooking) {
    return <RideStatus onCancel={() => setIsBooking(true)} />;
  }

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Solicitar un Viaje</CardTitle>
        <CardDescription>
          Encuentra tu taxi perfecto en Santa Cruz.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="pickup">Lugar de Recogida</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="pickup" placeholder="Introduce el lugar de recogida" className="pl-9" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="destination">Destino</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="destination" placeholder="Introduce el destino" className="pl-9" />
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h3 className="text-sm font-medium">Filtros Inteligentes</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox id="electric" />
              <Label htmlFor="electric" className="flex items-center gap-2 text-sm font-normal">
                <Leaf className="h-4 w-4 text-green-500" /> Eléctrico
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="accessible" />
              <Label htmlFor="accessible" className="flex items-center gap-2 text-sm font-normal">
                <Accessibility className="h-4 w-4 text-blue-500" /> Accesible
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="pets" />
              <Label htmlFor="pets" className="flex items-center gap-2 text-sm font-normal">
                <Dog className="h-4 w-4 text-orange-500" /> Admite Mascotas
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="maxi" />
              <Label htmlFor="maxi" className="flex items-center gap-2 text-sm font-normal">
                <Users className="h-4 w-4 text-purple-500" /> Maxi-Taxi
              </Label>
            </div>
          </div>
        </div>
        
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={'outline'}
              className={cn(
                'w-full justify-start text-left font-normal',
                !date && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, 'PPP') : <span>Programar para más tarde</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>

      </CardContent>
      <CardFooter className="mt-auto flex-col items-stretch gap-4 border-t px-6 py-4">
        <div className="flex justify-between text-sm">
            <div className='flex items-center gap-2 text-muted-foreground'>
                <Clock className="h-4 w-4" />
                <span>Llegada Estimada</span>
            </div>
            <span className="font-semibold">8 min</span>
        </div>
        <div className="flex justify-between text-lg">
            <div className='flex items-center gap-2 font-medium'>
                <Wallet className="h-5 w-5 text-primary" />
                <span>Tarifa Estimada</span>
            </div>
            <span className="font-bold">€9.50</span>
        </div>
        <div className="flex justify-between text-xs text-green-600">
            <span>CO₂ ahorrado vs. coche normal</span>
            <span>~0.5 kg</span>
        </div>
        <Button size="lg" className="w-full text-base font-bold" onClick={() => setIsBooking(false)}>
          <Car className="mr-2 h-5 w-5" />
          Solicitar Taxi
        </Button>
      </CardFooter>
    </Card>
  );
}
