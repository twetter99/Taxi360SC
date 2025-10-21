import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPlaceholder } from "@/components/map-placeholder";
import { mockTaxis } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function LiveMapPage() {
    return (
        <div className="grid h-full flex-1 grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <MapPlaceholder />
            </div>
            <div className="lg:col-span-1">
                <Card className="h-full">
                    <CardHeader>
                        <CardTitle className="font-headline">Servicios Activos</CardTitle>
                        <CardDescription>Taxis actualmente en servicio.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {mockTaxis.filter(t => t.status !== 'libre').map(taxi => (
                            <div key={taxi.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                                <div>
                                    <p className="font-semibold">{taxi.driverName}</p>
                                    <p className="text-xs text-muted-foreground">{taxi.plate}</p>
                                </div>
                                <Badge variant={taxi.status === 'ocupado' ? 'destructive' : 'default'}>{taxi.status}</Badge>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
