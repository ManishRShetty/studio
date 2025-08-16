import { TrafficLightsClient } from '@/components/admin/traffic-lights-client';
import { db } from '@/lib/firebase/config';
import { TrafficLight } from '@/lib/types';
import { collection, getDocs, QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';

async function getTrafficLights(): Promise<TrafficLight[]> {
    const snapshot = await getDocs(collection(db, 'trafficLights'));
    const lights: TrafficLight[] = [];
    snapshot.forEach((doc: QueryDocumentSnapshot<DocumentData>) => {
        lights.push({ id: doc.id, ...doc.data() } as TrafficLight);
    });
    return lights;
}

export default async function TrafficLightsPage() {
    const initialTrafficLights = await getTrafficLights();
    
    return (
        <div className="w-full">
            <TrafficLightsClient initialData={initialTrafficLights} />
        </div>
    );
}

// Ensure the page is always dynamically rendered to fetch fresh data on navigation.
export const dynamic = 'force-dynamic';
