
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Car, Clock, Star, XCircle } from "lucide-react";

const kpis = [
    { title: 'Taxis Activos', value: '18', icon: Car, change: '+2', changeType: 'increase' },
    { title: 'Servicios en Curso', value: '12', icon: Clock, change: '-1', changeType: 'decrease' },
    { title: 'Valoración Media', value: '4.8', icon: Star, change: '+0.1', changeType: 'increase' },
    { title: 'Cancelaciones Hoy', value: '4', icon: XCircle, change: '+3', changeType: 'decrease' },
    { title: 'Ingresos Totales (Hoy)', value: '€2,450', icon: DollarSign, change: '+15%', changeType: 'increase' },
];

export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                {kpis.map(kpi => (
                    <Card key={kpi.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                            <kpi.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{kpi.value}</div>
                            <p className={`text-xs ${kpi.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                                {kpi.change} desde ayer
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
             <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Demanda por Hora</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground">Gráfico de demanda aquí.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Zonas Calientes</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground">Mapa de calor de zonas aquí.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
