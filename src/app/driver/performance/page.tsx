'use client';

import { PerformanceAnalysis } from "@/components/performance-analysis";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, Clock, Star, TrendingUp } from "lucide-react";

const metrics = [
    { title: "Ingresos (Hoy)", value: "€120.50", icon: DollarSign },
    { title: "Horas Activas", value: "6.2", icon: Clock },
    { title: "Valoración Media", value: "4.9", icon: Star },
    { title: "Viajes Completados", value: "15", icon: TrendingUp },
];

export default function DriverPerformancePage() {
    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                 {metrics.map(metric => (
                    <Card key={metric.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                            <metric.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{metric.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Análisis de Desempeño con IA</CardTitle>
                    <CardDescription>Obtén un resumen de tu rendimiento basado en los comentarios de los clientes y las métricas de viaje.</CardDescription>
                </CardHeader>
                <CardContent>
                    <PerformanceAnalysis />
                </CardContent>
            </Card>
        </div>
    );
}
