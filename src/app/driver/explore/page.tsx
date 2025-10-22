'use client';

import { MapPlaceholder } from "@/components/map-placeholder";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MapPin, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function DriverExplorePage() {

    const handleNavigate = () => {
        toast({
            title: "Navegación no disponible",
            description: "Esta función abriría Google Maps o Waze.",
        })
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Explorar Zonas</CardTitle>
                    <CardDescription>Encuentra las mejores zonas para recibir viajes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-64 mb-4 rounded-lg overflow-hidden">
                        <MapPlaceholder />
                    </div>
                    <Button className="w-full" variant="outline" onClick={handleNavigate}>
                        Ir a una zona concurrida
                    </Button>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Modo Destino</CardTitle>
                    <CardDescription>Recibe viajes que se dirijan hacia tu destino.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Introduce tu destino" className="pl-9"/>
                    </div>
                    <RadioGroup defaultValue="flexible" className="grid grid-cols-2 gap-4">
                        <div>
                            <RadioGroupItem value="flexible" id="r1" className="sr-only" />
                            <Label htmlFor="r1" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                                <span className="font-semibold">Ruta Flexible</span>
                                <span className="text-xs text-center text-muted-foreground mt-1">Recibe viajes en la dirección general de tu destino.</span>
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="fast" id="r2" className="sr-only" />
                            <Label htmlFor="r2" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                                <span className="font-semibold">Ruta Rápida</span>
                                <span className="text-xs text-center text-muted-foreground mt-1">Solo viajes que están exactamente en tu ruta.</span>
                            </Label>
                        </div>
                    </RadioGroup>
                    <Button className="w-full" onClick={handleNavigate}><Search className="mr-2"/> Iniciar Modo Destino</Button>
                </CardContent>
            </Card>
        </div>
    );
}
