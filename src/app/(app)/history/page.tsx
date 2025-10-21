import { RideHistoryTable } from "@/components/ride-history-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockRides } from "@/lib/data";

export default function HistoryPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Ride History</CardTitle>
                    <CardDescription>Review your past trips and leave feedback.</CardDescription>
                </CardHeader>
                <CardContent>
                    <RideHistoryTable rides={mockRides} />
                </CardContent>
            </Card>
        </div>
    );
}
