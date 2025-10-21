'use client';

import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { mockDriver } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Car,
  MessageSquare,
  Phone,
  Send,
  Star,
  Shield,
  X,
} from 'lucide-react';

interface RideStatusProps {
    onCancel: () => void;
}

export function RideStatus({ onCancel }: RideStatusProps) {
  const driverAvatar = PlaceHolderImages.find(
    (img) => img.id === 'driver-avatar'
  );
  const driverInitials = mockDriver.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline">¡Conductor en camino!</CardTitle>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <CardDescription>Tu taxi llegará en ~5 minutos.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div className="flex items-center gap-4 rounded-lg border p-4">
          <Avatar className="h-16 w-16 border-2 border-primary">
            {driverAvatar && (
              <AvatarImage
                src={driverAvatar.imageUrl}
                alt={mockDriver.name}
                data-ai-hint={driverAvatar.imageHint}
              />
            )}
            <AvatarFallback className="bg-secondary text-secondary-foreground text-xl">
              {driverInitials}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h3 className="font-semibold">{mockDriver.name}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="h-4 w-4 text-primary fill-primary" />
              <span>{mockDriver.rating}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Car className="h-3 w-3" />
              <span>
                {mockDriver.vehicle.model} - {mockDriver.vehicle.plate}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Shield className="h-3 w-3" />
              <span>Lic: {mockDriver.licenseNumber}</span>
            </div>
          </div>
          <div className="ml-auto flex flex-col gap-2">
            <Button size="icon" variant="outline">
              <Phone className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="outline">
              <MessageSquare className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
            <h4 className="text-sm font-medium">Chatear con el conductor</h4>
            <div className="space-y-3 rounded-lg border p-3 h-48 overflow-y-auto flex flex-col">
                <div className="text-xs text-muted-foreground text-center">Hoy</div>
                <div className="bg-secondary p-2 rounded-lg max-w-[80%] self-start">Estoy llegando.</div>
                <div className="bg-primary/80 text-primary-foreground p-2 rounded-lg max-w-[80%] self-end">¡Perfecto, gracias!</div>
            </div>
            <div className="relative">
                <Input placeholder="Escribe tu mensaje..." className="pr-10"/>
                <Button size="icon" variant="ghost" className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8">
                    <Send className="h-4 w-4"/>
                </Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
