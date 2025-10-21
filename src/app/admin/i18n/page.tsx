import { DataTable } from '@/components/admin/data-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const mockTranslations = [
  { id: 'welcome_message', es: 'Bienvenido', en: 'Welcome', de: 'Willkommen', fr: 'Bienvenue', it: 'Benvenuto' },
  { id: 'request_taxi', es: 'Pedir Taxi', en: 'Request Taxi', de: 'Taxi anfordern', fr: 'Commander un taxi', it: 'Richiedi un taxi' },
];

const columns = [
    { accessorKey: 'id', header: 'Clave' },
    { accessorKey: 'es', header: 'Español' },
    { accessorKey: 'en', header: 'Inglés' },
    { accessorKey: 'de', header: 'Alemán' },
    { accessorKey: 'fr', header: 'Francés' },
    { accessorKey: 'it', header: 'Italiano' },
];

export default function I18nPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Gestión de Traducciones</CardTitle>
                <CardDescription>Tabla de claves y valores para la internacionalización de la app.</CardDescription>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={mockTranslations} />
            </CardContent>
        </Card>
    );
}
