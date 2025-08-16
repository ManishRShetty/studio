'use client';

import React, { useState, useEffect, useRef } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import type { Ambulance, TrafficLight } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { calculateDistance } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Play, Pause, Loader2 } from 'lucide-react';

interface AmbulanceSimulatorProps {
    ambulances: Ambulance[];
    trafficLights: TrafficLight[];
}

const SIMULATION_STEP_LAT = 0.0005; // ~55 meters
const SIMULATION_STEP_LNG = 0.0007; // ~55 meters at this latitude
const GEOFENCE_RADIUS_KM = 0.5; // 500 meters

export function AmbulanceSimulator({ ambulances, trafficLights }: AmbulanceSimulatorProps) {
    const [isSimulating, setIsSimulating] = useState(false);
    const [speed, setSpeed] = useState(50);
    const { toast } = useToast();
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const ambulance = ambulances.length > 0 ? ambulances[0] : null;

    const stopSimulation = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setIsSimulating(false);
    };

    const runSimulationStep = async () => {
        if (!ambulance) return;

        // Moves ambulance towards a fixed destination for demo
        const destination = { lat: 40.7829, lng: -73.9654 }; // Central Park
        const currentLoc = { lat: ambulance.location.latitude, lng: ambulance.location.longitude };
        
        const latDiff = destination.lat - currentLoc.lat;
        const lngDiff = destination.lng - currentLoc.lng;
        const angle = Math.atan2(lngDiff, latDiff);
        
        const newLat = currentLoc.lat + SIMULATION_STEP_LAT * Math.cos(angle);
        const newLng = currentLoc.lng + SIMULATION_STEP_LNG * Math.sin(angle);

        const ambulanceRef = doc(db, 'ambulances', ambulance.id);
        await updateDoc(ambulanceRef, {
            location: { latitude: newLat, longitude: newLng },
            status: 'en_route',
        });
        
        await checkTrafficLights(newLat, newLng);
    };

    const startSimulation = () => {
        if (!ambulance) {
            toast({ variant: 'destructive', title: 'No ambulance found to simulate.' });
            return;
        }
        
        stopSimulation();
        setIsSimulating(true);

        const interval = 2000 - (speed * 18);
        intervalRef.current = setInterval(runSimulationStep, interval);
    };

    const checkTrafficLights = async (ambLat: number, ambLng: number) => {
        for (const light of trafficLights) {
            const distance = calculateDistance(ambLat, ambLng, light.location.latitude, light.location.longitude);
            const lightRef = doc(db, 'trafficLights', light.id);

            if (distance <= GEOFENCE_RADIUS_KM && light.status !== 'green') {
                await updateDoc(lightRef, { status: 'green' });
                toast({ title: `Signal Priority`, description: `${light.intersectionName} turned GREEN for ambulance.` });
            } else if (distance > GEOFENCE_RADIUS_KM && light.status === 'green') {
                await updateDoc(lightRef, { status: 'normal' });
            }
        }
    };
    
    useEffect(() => {
        return () => stopSimulation();
    }, []);

    useEffect(() => {
        if (isSimulating) {
            // Restart with new speed
            startSimulation();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [speed]);


    if (!ambulance) {
        return <p className="text-sm text-center text-muted-foreground p-4">Waiting for ambulance data...</p>;
    }

    return (
        <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
                Control the movement of vehicle <strong>{ambulance.vehicleId}</strong>.
            </p>
            <div className="space-y-3">
                <Label htmlFor="speed-slider">Speed ({speed})</Label>
                <Slider
                    id="speed-slider"
                    defaultValue={[speed]}
                    max={100}
                    step={1}
                    onValueChange={(value) => setSpeed(value[0])}
                    disabled={isSimulating}
                />
            </div>
            <div className="flex gap-2">
                 <Button onClick={isSimulating ? stopSimulation : startSimulation} className="w-full">
                    {isSimulating ? (
                        <><Pause className="mr-2 h-4 w-4" /> Stop</>
                    ) : (
                        <><Play className="mr-2 h-4 w-4" /> Start</>
                    )}
                </Button>
            </div>
        </div>
    );
}
