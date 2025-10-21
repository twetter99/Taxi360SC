'use client';

import { RideHistoryTable } from "@/components/ride-history-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockRides } from "@/lib/data";

export default function HistoryPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Tu Historial de Viajes</CardTitle>
                    <CardDescription>Revisa tus viajes pasados y deja comentarios.</CardDescription>
                </CardHeader>
                <CardContent>
                    <RideHistoryTable rides={mockRides} />
                </CardContent>
            </Card>
        </div>
    );
}
