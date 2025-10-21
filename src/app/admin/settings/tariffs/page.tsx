import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function TariffsPage() {
    return (
        <div className="grid gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Parámetros de Tarifas</CardTitle>
                    <CardDescription>Edita los valores base para el cálculo de tarifas.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="base-fare">Bajada de bandera (€)</Label>
                        <Input id="base-fare" type="number" defaultValue="2.50" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="km-fare">Tarifa por km (€)</Label>
                        <Input id="km-fare" type="number" defaultValue="1.10" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="night-fare">Suplemento nocturno (%)</Label>
                        <Input id="night-fare" type="number" defaultValue="25" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="holiday-fare">Suplemento festivo (%)</Label>
                        <Input id="holiday-fare" type="number" defaultValue="15" />
                    </div>
                    <Button>Guardar Tarifas</Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Gestión de Zonas</CardTitle>
                    <CardDescription>Activa o desactiva zonas de alta demanda o sin servicio.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-3">
                        <p>Zona Aeropuerto Norte (Alta Demanda)</p>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-3">
                        <p>Zona Anaga Rural (Sin Servicio)</p>
                        <Switch />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
