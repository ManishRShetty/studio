'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, deleteDoc, doc, GeoPoint } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { z } from 'zod';

const TrafficLightSchema = z.object({
    intersectionName: z.string().min(3, "Intersection name is too short"),
    latitude: z.coerce.number().min(-90, "Invalid latitude").max(90, "Invalid latitude"),
    longitude: z.coerce.number().min(-180, "Invalid longitude").max(180, "Invalid longitude"),
});

export async function addTrafficLight(formData: FormData) {
    const validatedFields = TrafficLightSchema.safeParse({
        intersectionName: formData.get('intersectionName'),
        latitude: formData.get('latitude'),
        longitude: formData.get('longitude'),
    });
    
    if (!validatedFields.success) {
        return { error: validatedFields.error.flatten().fieldErrors };
    }

    try {
        await addDoc(collection(db, 'trafficLights'), {
            intersectionName: validatedFields.data.intersectionName,
            location: new GeoPoint(validatedFields.data.latitude, validatedFields.data.longitude),
            status: 'normal'
        });
        revalidatePath('/admin/traffic-lights');
        return { success: "Traffic light added successfully." };
    } catch (error) {
        return { error: "Failed to add traffic light to database." };
    }
}

export async function deleteTrafficLight(id: string) {
    if (!id) {
        return { error: "ID is required to delete a traffic light." };
    }
    try {
        await deleteDoc(doc(db, 'trafficLights', id));
        revalidatePath('/admin/traffic-lights');
        return { success: "Traffic light deleted successfully." };
    } catch (e) {
        return { error: "Failed to delete traffic light from database." };
    }
}
