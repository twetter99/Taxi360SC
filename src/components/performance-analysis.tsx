'use client';

import { useState } from 'react';
import { getDriverPerformance } from '@/app/actions';
import { Button } from './ui/button';
import { mockDriver, mockRides } from '@/lib/data';
import { AnalyzeDriverPerformanceOutput } from '@/ai/flows/feedback-and-gamification';
import { Skeleton } from './ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ThumbsUp, ThumbsDown, Award, Lightbulb } from 'lucide-react';

export function PerformanceAnalysis() {
  const [analysis, setAnalysis] =
    useState<AnalyzeDriverPerformanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalysis = async () => {
    setIsLoading(true);
    const feedback = mockRides
      .map((ride) => ride.feedback)
      .filter((fb): fb is string => !!fb);
    const ratings = mockRides
      .map((ride) => ride.rating)
      .filter((r): r is number => !!r);

    const result = await getDriverPerformance({
      driverId: mockDriver.id,
      feedback,
      ratings,
    });
    setAnalysis(result);
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-lg border p-4">
        <div>
          <h3 className="font-semibold">{mockDriver.name}</h3>
          <p className="text-sm text-muted-foreground">
            ID de Conductor: {mockDriver.id}
          </p>
        </div>
        <Button onClick={handleAnalysis} disabled={isLoading}>
          {isLoading ? 'Analizando...' : 'Analizar Desempeño'}
        </Button>
      </div>

      {isLoading && (
        <div className="grid gap-6 md:grid-cols-2">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
        </div>
      )}

      {analysis && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
                <CardTitle className="text-base font-medium">Sentimiento General</CardTitle>
            </CardHeader>
            <CardContent>
                <Badge variant={analysis.overallSentiment === 'positive' ? 'default' : 'secondary'} className={analysis.overallSentiment === 'positive' ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}>
                    {analysis.overallSentiment === 'positive' ? 'Positivo' : (analysis.overallSentiment === 'negative' ? 'Negativo' : 'Mixto')}
                </Badge>
            </CardContent>
          </Card>
          
          <Card className={analysis.isTopPerformer ? "bg-primary/10 border-primary" : ""}>
             <CardHeader>
                <CardTitle className="text-base font-medium flex items-center gap-2">
                    <Award className="w-5 h-5"/>
                    Estado de Mejor Desempeño
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-2xl font-bold">
                    {analysis.isTopPerformer ? 'Sí' : 'No'}
                </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle className="text-base font-medium flex items-center gap-2 text-green-600">
                    <ThumbsUp className="w-5 h-5"/>
                    Fortalezas Clave
                </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-1 pl-5">
                {analysis.keyStrengths.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle className="text-base font-medium flex items-center gap-2 text-orange-600">
                    <ThumbsDown className="w-5 h-5"/>
                    Áreas de Mejora
                </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-1 pl-5">
                {analysis.areasForImprovement.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          {analysis.isTopPerformer && analysis.recommendations.length > 0 && (
            <Card className="md:col-span-2 bg-accent/20 border-accent">
                <CardHeader>
                    <CardTitle className="text-base font-medium flex items-center gap-2 text-accent-foreground">
                        <Lightbulb className="w-5 h-5"/>
                        Recomendaciones
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc space-y-1 pl-5">
                        {analysis.recommendations.map((item, i) => (
                        <li key={i}>{item}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
          )}

        </div>
      )}
    </div>
  );
}
