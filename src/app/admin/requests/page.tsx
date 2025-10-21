import { DataTable } from '@/components/admin/data-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockRides } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';

const columns = [
    { accessorKey: 'id', header: 'ID' },
    { accessorKey: 'date', header: 'Fecha' },
    { accessorKey: 'origin', header: 'Origen' },
    { accessorKey: 'destination', header: 'Destino' },
    { accessorKey: 'fare', header: 'Tarifa', cell: ({row}: any) => `€${row.original.fare.toFixed(2)}` },
    { accessorKey: 'status', header: 'Estado', cell: ({row}: any) => <Badge>{row.original.status}</Badge> },
    { 
        id: 'actions', 
        header: 'Acciones', 
        cell: () => (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Abrir menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem>Reasignar (simulado)</DropdownMenuItem>
                    <DropdownMenuItem>Cancelar (simulado)</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        )
    },
];

export default function RequestsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Gestión de Solicitudes</CardTitle>
                <CardDescription>Visualiza y gestiona todas las solicitudes de viaje.</CardDescription>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={mockRides} />
            </CardContent>
        </Card>
    );
}
