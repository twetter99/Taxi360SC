'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, ArrowDownToLine } from "lucide-react";
import { RideHistoryTable } from "@/components/ride-history-table";
import { mockRides } from "@/lib/data";

export default function DriverEarningsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle className="font-headline">Ganancias</CardTitle>
                            <CardDescription>Tu actividad de esta semana.</CardDescription>
                        </div>
                        <Button variant="outline"><ArrowDownToLine className="mr-2"/> Reporte</Button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="rounded-lg bg-muted p-6 text-center">
                        <p className="text-sm text-muted-foreground">Ganancias de esta semana</p>
                        <p className="text-4xl font-bold tracking-tighter">€482.30</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-lg bg-muted/50 p-4 text-center">
                            <p className="text-sm text-muted-foreground">Viajes</p>
                            <p className="text-2xl font-bold">58</p>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-4 text-center">
                            <p className="text-sm text-muted-foreground">Horas online</p>
                            <p className="text-2xl font-bold">31.5</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Historial de Viajes</CardTitle>
                    <CardDescription>Detalle de tus viajes completados.</CardDescription>
                </CardHeader>
                <CardContent>
                    <RideHistoryTable rides={mockRides} showDriver={false} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Billetera</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <p className="text-lg">Balance actual: <span className="font-bold">€157.90</span></p>
                    <Button size="lg" className="w-full"><DollarSign className="mr-2"/> Retiro Inmediato</Button>
                </CardContent>
            </Card>
        </div>
    );
}
