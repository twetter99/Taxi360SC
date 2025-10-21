import { PerformanceAnalysis } from "@/components/performance-analysis";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PerformancePage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Performance Review</CardTitle>
                    <CardDescription>
                        Analyze driver performance based on feedback and ratings.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <PerformanceAnalysis />
                </CardContent>
            </Card>
        </div>
    );
}
