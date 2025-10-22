'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Power, Zap, Star, Clock, Euro } from "lucide-react";
import { cn } from '@/lib/utils';

export default function DriverHomePage() {
    const [isOnline, setIsOnline] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex flex-col items-center gap-4">
                <Button 
                    className={cn(
                        "h-48 w-48 rounded-full text-2xl font-bold shadow-lg transition-all duration-300 flex flex-col",
                        isOnline ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"
                    )}
                    onClick={() => setIsOnline(!isOnline)}
                >
                    <Power className="h-12 w-12 mb-2" />
                    {isOnline ? 'Desconectar' : 'Conectar'}
                </Button>
                <p className="text-sm text-muted-foreground">
                    {isOnline ? "Estás conectado y visible para pasajeros." : "No estás recibiendo ofertas de viaje."}
                </p>
            </div>

            <Card>
                 <CardHeader>
                    <CardTitle className="font-headline">Resumen de Hoy</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-center">
                    <div className="rounded-lg bg-muted p-4">
                        <Euro className="mx-auto h-6 w-6 text-muted-foreground mb-1"/>
                        <p className="text-2xl font-bold">€120.50</p>
                        <p className="text-xs text-muted-foreground">Ingresos</p>
                    </div>
                     <div className="rounded-lg bg-muted p-4">
                        <Zap className="mx-auto h-6 w-6 text-muted-foreground mb-1"/>
                        <p className="text-2xl font-bold">15</p>
                         <p className="text-xs text-muted-foreground">Viajes</p>
                    </div>
                     <div className="rounded-lg bg-muted p-4">
                        <Star className="mx-auto h-6 w-6 text-muted-foreground mb-1"/>
                        <p className="text-2xl font-bold">4.9</p>
                         <p className="text-xs text-muted-foreground">Valoración</p>
                    </div>
                     <div className="rounded-lg bg-muted p-4">
                        <Clock className="mx-auto h-6 w-6 text-muted-foreground mb-1"/>
                        <p className="text-2xl font-bold">6.2h</p>
                        <p className="text-xs text-muted-foreground">Horas</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
