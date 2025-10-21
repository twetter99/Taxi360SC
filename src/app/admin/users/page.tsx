import { DataTable } from '@/components/admin/data-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockUser, mockDriver } from '@/lib/data';

const passengerColumns = [
    { accessorKey: 'name', header: 'Nombre' },
    { accessorKey: 'email', header: 'Email' },
    { accessorKey: 'dni', header: 'DNI' },
];
const driverColumns = [
    { accessorKey: 'name', header: 'Nombre' },
    { accessorKey: 'licenseNumber', header: 'Licencia' },
    { accessorKey: 'vehicle.plate', header: 'Matrícula' },
    { accessorKey: 'rating', header: 'Valoración' },
];

// Mock more data for tables
const mockPassengers = Array(25).fill(null).map((_, i) => ({...mockUser, id: `user-${i+1}`, name: `Pasajero ${i+1}`, email: `pasajero${i+1}@email.com`, dni: `123456${i}`}));
const mockDrivers = Array(20).fill(null).map((_, i) => ({...mockDriver, id: `driver-${i+1}`, name: `Conductor ${i+1}`, licenseNumber: `SC-5432${i}`}));

export default function UsersPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Gestión de Usuarios</CardTitle>
                <CardDescription>Administra pasajeros y conductores de la plataforma.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Tabs defaultValue="passengers">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="passengers">Pasajeros</TabsTrigger>
                        <TabsTrigger value="drivers">Conductores</TabsTrigger>
                    </TabsList>
                    <TabsContent value="passengers">
                        <DataTable columns={passengerColumns} data={mockPassengers} />
                    </TabsContent>
                    <TabsContent value="drivers">
                        <DataTable columns={driverColumns} data={mockDrivers} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
