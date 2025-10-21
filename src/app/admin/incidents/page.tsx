import { DataTable } from '@/components/admin/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const mockIncidents = [
  { id: 'INC-001', type: 'Pánico', priority: 'Alta', status: 'Abierto', user: 'Javier Ríos', timestamp: new Date().toISOString() },
  { id: 'INC-002', type: 'Ticket', priority: 'Media', status: 'En Progreso', user: 'Elena Cruz', timestamp: new Date().toISOString() },
  { id: 'INC-003', type: 'Ticket', priority: 'Baja', status: 'Cerrado', user: 'Otro Usuario', timestamp: new Date().toISOString() },
];

const columns = [
    { accessorKey: 'id', header: 'ID' },
    { accessorKey: 'type', header: 'Tipo', cell: ({row}: any) => <Badge variant={row.original.type === 'Pánico' ? 'destructive' : 'secondary'}>{row.original.type}</Badge> },
    { accessorKey: 'priority', header: 'Prioridad' },
    { accessorKey: 'status', header: 'Estado' },
    { accessorKey: 'user', header: 'Usuario/Conductor' },
    { accessorKey: 'timestamp', header: 'Fecha' },
    { id: 'actions', header: 'Acciones', cell: ({row}: any) => <Button variant="outline" size="sm" disabled={row.original.status === 'Cerrado'}>Marcar como Atendido</Button> },
];

export default function IncidentsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Incidencias y Alertas de Pánico</CardTitle>
                <CardDescription>Listado de alertas de pánico y tickets de soporte.</CardDescription>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={mockIncidents} />
            </CardContent>
        </Card>
    );
}
