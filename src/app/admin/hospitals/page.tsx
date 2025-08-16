import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Construction } from 'lucide-react';

export default function HospitalsPage() {
    return (
        <div className="flex items-center justify-center h-full">
            <Card className="w-full max-w-lg text-center">
                <CardHeader>
                    <div className="mx-auto bg-amber-100 p-3 rounded-full w-fit">
                        <Construction className="h-8 w-8 text-amber-600" />
                    </div>
                    <CardTitle className="mt-4">Under Construction</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        The Hospital Management page is currently being built. Please check back later.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
