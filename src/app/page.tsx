'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { MapView } from '@/components/map/map-view';
import { AmbulanceSimulator } from '@/components/map/ambulance-simulator';
import { useFirestoreCollection } from '@/lib/hooks/use-firestore-collection';
import { Ambulance, Hospital, TrafficLight } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RouteOptimizer } from '@/components/ai/route-optimizer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogIn, Ambulance as AmbulanceIcon } from 'lucide-react';

export default function Home() {
    const { data: ambulances, loading: ambulanceLoading } = useFirestoreCollection<Ambulance>('ambulances');
    const { data: trafficLights, loading: trafficLightsLoading } = useFirestoreCollection<TrafficLight>('trafficLights');
    const { data: hospitals, loading: hospitalsLoading } = useFirestoreCollection<Hospital>('hospitals');

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background p-4 text-center">
                <Card className="max-w-md">
                    <CardHeader>
                        <CardTitle className="text-destructive">Configuration Error</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>
                            Google Maps API Key is not configured.
                        </p>
                        <p className="text-muted-foreground text-sm mt-2">
                            Please set <code className="bg-muted px-1 py-0.5 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> in your environment variables.
                        </p>
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    const loading = ambulanceLoading || trafficLightsLoading || hospitalsLoading;
    const activeAmbulance = ambulances.length > 0 ? ambulances[0] : undefined;

    return (
        <APIProvider apiKey={apiKey}>
            <main className="relative h-screen w-screen overflow-hidden">
                <MapView 
                    ambulances={ambulances} 
                    trafficLights={trafficLights}
                    hospitals={hospitals}
                    loading={loading}
                />
                <div className="absolute top-4 left-4 z-10 space-y-4 w-[350px]">
                    <Card className="shadow-2xl bg-card/80 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <AmbulanceIcon className="text-primary"/>
                                Ambulance Simulator
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <AmbulanceSimulator ambulances={ambulances} trafficLights={trafficLights} />
                        </CardContent>
                    </Card>
                    <Card className="shadow-2xl bg-card/80 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-primary">
                                  <path d="M12.378 1.602a.75.75 0 00-.756 0L3.322 6.03a.75.75 0 00.168 1.342l4.336 1.35V14.25a.75.75 0 00.75.75h3.646a.75.75 0 00.75-.75v-5.528l4.336-1.35a.75.75 0 00.168-1.342L12.378 1.602zM12 15.75a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v3.188a.75.75 0 01-.75.75h-.008a.75.75 0 01-.75-.75v-3.188zM14.25 15a.75.75 0 00-.75.75v3.188c0 .414.336.75.75.75h.008a.75.75 0 00.75-.75v-3.188a.75.75 0 00-.75-.75h-.008zM10.5 15.75a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v3.188a.75.75 0 01-.75.75h-.008a.75.75 0 01-.75-.75v-3.188zM9 15a.75.75 0 00-.75.75v3.188c0 .414.336.75.75.75h.008a.75.75 0 00.75-.75v-3.188A.75.75 0 009.008 15H9z" />
                                </svg>
                                AI Route Optimization
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <RouteOptimizer ambulance={activeAmbulance} />
                        </CardContent>
                    </Card>
                </div>
                 <div className="absolute top-4 right-4 z-10">
                    <Link href="/admin" passHref>
                        <Button variant="secondary" className="shadow-lg">
                            <LogIn className="mr-2 h-4 w-4" /> Admin Panel
                        </Button>
                    </Link>
                </div>
            </main>
        </APIProvider>
    );
}
