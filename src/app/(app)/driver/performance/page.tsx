import { PerformanceAnalysis } from "@/components/performance-analysis";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PerformancePage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Revisión de Desempeño</CardTitle>
                    <CardDescription>
                        Analiza el desempeño del conductor basado en comentarios y calificaciones.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <PerformanceAnalysis />
                </CardContent>
            </Card>
        </div>
    );
}
