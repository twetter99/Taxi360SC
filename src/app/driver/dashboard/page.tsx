
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X, Coffee } from "lucide-react";
import { RideHistoryTable } from "@/components/ride-history-table";
import { mockRides } from "@/lib/data";
import { PanicButtonCard } from "@/components/panic-button-card";

const incomingRequests = mockRides.slice(0, 2).map(r => ({...r, status: 'En Progreso'}));

export default function DriverDashboardPage() {
    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Tu Estado Actual</CardTitle>
                        <CardDescription>Cambia tu estado para empezar o dejar de recibir viajes.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex gap-4">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white" size="lg"><Check className="mr-2"/>Disponible</Button>
                        <Button className="flex-1" variant="destructive" size="lg"><X className="mr-2"/>Ocupado</Button>
                        <Button className="flex-1" variant="outline" size="lg"><Coffee className="mr-2"/>Descanso</Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Servicios Entrantes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {incomingRequests.length > 0 ? (
                            <div className="space-y-4">
                            {incomingRequests.map(ride => (
                                <div key={ride.id} className="flex items-center justify-between p-4 rounded-lg border">
                                    <div>
                                        <p className="font-semibold">{ride.origin} &rarr; {ride.destination}</p>
                                        <p className="text-sm text-muted-foreground">Tarifa estimada: €{ride.fare.toFixed(2)}</p>
                                    </div>
                                    <Button>Aceptar Servicio</Button>
                                </div>
                            ))}
                            </div>
                        ) : (
                            <p className="text-muted-foreground">No hay solicitudes de viaje en este momento.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1 space-y-6">
                <PanicButtonCard />
            </div>
        </div>
    );
}
