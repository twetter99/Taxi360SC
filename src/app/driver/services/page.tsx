'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockRides } from "@/lib/data";

const incomingRequests = mockRides.slice(0, 3).map(r => ({...r, status: 'Buscando'}));

export default function DriverServicesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Servicios Entrantes</CardTitle>
                <CardDescription>Acepta un nuevo viaje para empezar.</CardDescription>
            </CardHeader>
            <CardContent>
                {incomingRequests.length > 0 ? (
                    <div className="space-y-4">
                    {incomingRequests.map(ride => (
                        <div key={ride.id} className="flex flex-col items-start gap-4 p-4 rounded-lg border">
                            <div>
                                <p className="font-semibold text-base">{ride.origin}</p>
                                <p className="text-sm text-muted-foreground">&rarr; {ride.destination}</p>
                            </div>
                             <div className="flex w-full items-center justify-between">
                                <p className="text-lg font-bold">€{ride.fare.toFixed(2)}</p>
                                <Button size="lg" className="h-12 text-base">Aceptar Servicio</Button>
                            </div>
                        </div>
                    ))}
                    </div>
                ) : (
                    <p className="text-center text-muted-foreground py-10">No hay solicitudes de viaje en este momento.</p>
                )}
            </CardContent>
        </Card>
    );
}
