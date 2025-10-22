'use client';

import { PanicButtonCard } from "@/components/panic-button-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Share2, MessageSquare, FileCheck2 } from "lucide-react";

export default function DriverSafetyPage() {
    return (
        <div className="space-y-6">
            <PanicButtonCard />

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Herramientas de Seguridad</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-3">
                    <Button variant="outline" className="h-14 justify-start text-base">
                        <Share2 className="mr-4"/> Compartir mi viaje
                    </Button>
                     <Button variant="outline" className="h-14 justify-start text-base">
                        <MessageSquare className="mr-4"/> Contactar a Soporte
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Centro de Documentos</CardTitle>
                    <CardDescription>Asegúrate de que tus documentos están al día.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3 text-sm">
                        <li className="flex justify-between items-center">
                            <span>Licencia de Conducir</span>
                            <span className="flex items-center gap-1 text-green-600 font-medium"><FileCheck2 className="w-4 h-4"/> Verificado</span>
                        </li>
                        <li className="flex justify-between items-center">
                            <span>Permiso de Taxi</span>
                             <span className="flex items-center gap-1 text-green-600 font-medium"><FileCheck2 className="w-4 h-4"/> Verificado</span>
                        </li>
                         <li className="flex justify-between items-center">
                            <span>Seguro del Vehículo</span>
                             <span className="text-orange-600 font-medium">Expira en 15 días</span>
                        </li>
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
