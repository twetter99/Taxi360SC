import { DataTable } from '@/components/admin/data-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const mockAuditLogs = [
  { id: 1, user: 'admin@taxi360.sc', action: 'Bloqueado el usuario "testuser"', timestamp: new Date().toISOString() },
  { id: 2, user: 'admin@taxi360.sc', action: 'Actualizada la tarifa nocturna a 1.25x', timestamp: new Date().toISOString() },
  { id: 3, user: 'system', action: 'Generado reporte semanal de conductores', timestamp: new Date().toISOString() },
];

const columns = [
    { accessorKey: 'timestamp', header: 'Fecha y Hora' },
    { accessorKey: 'user', header: 'Usuario' },
    { accessorKey: 'action', header: 'Acción' },
];

export default function AuditLogPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Registro de Auditoría</CardTitle>
                <CardDescription>Registro de todas las acciones administrativas realizadas en la plataforma.</CardDescription>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={mockAuditLogs} />
            </CardContent>
        </Card>
    );
}
