import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRole } from '@/context/role-context';

export default function SettingsPage() {
    const { setRole } = useRole();

    const handleViewAs = (role: 'user' | 'driver') => {
        setRole(role);
    };

    return (
        <div className="grid gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Ajustes Generales</CardTitle>
                    <CardDescription>Parámetros generales de la plataforma.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="max-drivers">Máximo de conductores simultáneos</Label>
                        <Input id="max-drivers" type="number" defaultValue="150" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="surge-multiplier">Multiplicador de tarifa dinámica (max)</Label>
                        <Input id="surge-multiplier" type="text" defaultValue="2.5x" />
                    </div>
                    <Button>Guardar Ajustes</Button>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Probar como...</CardTitle>
                    <CardDescription>Navega por la aplicación con un rol diferente para probar la experiencia.</CardDescription>
                </CardHeader>
                <CardContent className="flex gap-4">
                    <Button variant="outline" onClick={() => handleViewAs('user')}>Ver como Usuario</Button>
                    <Button variant="outline" onClick={() => handleViewAs('driver')}>Ver como Conductor</Button>
                </CardContent>
            </Card>
            
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle className="font-headline">Roles y Permisos</CardTitle>
                    <CardDescription>Definición de roles (solo lectura por ahora).</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                        <p><span className="font-semibold text-foreground">Admin:</span> Acceso total al BackOffice.</p>
                        <p><span className="font-semibold text-foreground">Driver:</span> Acceso al dashboard de conductor.</p>
                        <p><span className="font-semibold text-foreground">User:</span> Acceso a la app de pasajero.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
