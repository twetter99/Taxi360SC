'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockRides } from "@/lib/data";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Filter } from "lucide-react";

const incomingRequests = mockRides.slice(0, 3).map(r => ({...r, status: 'Buscando'}));

export default function DriverOffersPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Ofertas de Viaje</CardTitle>
                    <CardDescription>Acepta un nuevo viaje para empezar.</CardDescription>
                </CardHeader>
                <CardContent>
                    {incomingRequests.length > 0 ? (
                        <div className="space-y-4">
                        {incomingRequests.map(ride => (
                            <Card key={ride.id} className="overflow-hidden">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <p className="text-2xl font-bold">€{ride.fare.toFixed(2)}</p>
                                        <div className="text-right">
                                            <p className="font-semibold text-sm">~8 min</p>
                                            <p className="text-xs text-muted-foreground">3.2 km</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-base truncate">{ride.origin}</p>
                                        <p className="text-sm text-muted-foreground">&rarr; {ride.destination}</p>
                                    </div>
                                </CardContent>
                                <div className="grid grid-cols-2">
                                    <Button variant="ghost" className="h-14 rounded-none text-red-600 hover:bg-red-50 hover:text-red-700">Rechazar</Button>
                                    <Button className="h-14 rounded-none bg-green-600 hover:bg-green-700 text-lg">Aceptar</Button>
                                </div>
                            </Card>
                        ))}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-10">No hay ofertas de viaje en este momento.</p>
                    )}
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Filter className="w-5 h-5"/> Filtros de Ofertas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="auto-accept" />
                        <Label htmlFor="auto-accept">Auto-aceptar viajes</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                        <Checkbox id="long-trips" />
                        <Label htmlFor="long-trips">Solo viajes largos (+15 min)</Label>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
