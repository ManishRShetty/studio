'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Ambulance } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Lightbulb, Loader2 } from 'lucide-react';
import { run } from '@genkit-ai/next/client';
import { suggestRouteFlow } from '@/ai/flows/suggestRoute';

interface RouteOptimizerProps {
    ambulance: Ambulance | undefined;
}

export function RouteOptimizer({ ambulance }: RouteOptimizerProps) {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{ recommendation: string; details: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleOptimize = async () => {
        if (!ambulance) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await run(suggestRouteFlow, ambulance.id);
            if(response) {
                setResult(response);
            } else {
                setError('AI service did not return a response.');
            }
        } catch (e) {
            setError(e instanceof Error ? e.message : 'An unexpected error occurred.');
        } finally {
            setLoading(false);
        }
    };

    if (!ambulance) {
        return <p className="text-sm text-center text-muted-foreground p-4">Ambulance not active.</p>;
    }

    return (
        <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
                Use AI to analyze traffic data and suggest the best route for <strong>{ambulance.vehicleId}</strong>.
            </p>
            <Button onClick={handleOptimize} disabled={loading} className="w-full">
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Optimizing...</> : 'Suggest Optimal Route'}
            </Button>

            {result && (
                <Alert className="border-accent text-accent">
                    <Lightbulb className="h-4 w-4 !text-accent" />
                    <AlertTitle>{result.recommendation}</AlertTitle>
                    <AlertDescription className="text-accent-foreground/80">
                        {result.details}
                    </AlertDescription>
                </Alert>
            )}
            {error && (
                <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Error Generating Suggestion</AlertTitle>
                    <AlertDescription>
                        {error}
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}
