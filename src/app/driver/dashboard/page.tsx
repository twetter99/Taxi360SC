'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X, Coffee } from "lucide-react";

export default function DriverDashboardPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Tu Estado Actual</CardTitle>
                    <CardDescription>Cambia tu estado para empezar o dejar de recibir viajes.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white h-16 text-lg" size="lg"><Check className="mr-2 h-6 w-6"/>Disponible</Button>
                    <Button className="flex-1 h-16 text-lg" variant="destructive" size="lg"><X className="mr-2 h-6 w-6"/>Ocupado</Button>
                    <Button className="flex-1 h-16 text-lg" variant="outline" size="lg"><Coffee className="mr-2 h-6 w-6"/>Descanso</Button>
                </CardContent>
            </Card>

            <Card>
                 <CardHeader>
                    <CardTitle className="font-headline">Resumen del Día</CardTitle>
                    <CardDescription>Tu actividad de hoy de un vistazo.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-center">
                    <div className="rounded-lg bg-muted p-4">
                        <p className="text-sm text-muted-foreground">Ingresos</p>
                        <p className="text-2xl font-bold">€120.50</p>
                    </div>
                     <div className="rounded-lg bg-muted p-4">
                        <p className="text-sm text-muted-foreground">Viajes</p>
                        <p className="text-2xl font-bold">15</p>
                    </div>
                     <div className="rounded-lg bg-muted p-4">
                        <p className="text-sm text-muted-foreground">Horas</p>
                        <p className="text-2xl font-bold">6.2</p>
                    </div>
                     <div className="rounded-lg bg-muted p-4">
                        <p className="text-sm text-muted-foreground">Valoración</p>
                        <p className="text-2xl font-bold">4.9 ★</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
