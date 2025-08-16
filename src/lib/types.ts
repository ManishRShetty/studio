import type { GeoPoint } from 'firebase/firestore';

export interface AdminUser {
  uid: string;
  email: string | null;
  role: 'admin';
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  location: GeoPoint;
}

export interface TrafficLight {
  id: string;
  intersectionName: string;
  location: GeoPoint;
  status: 'red' | 'green' | 'yellow' | 'normal';
}

export interface Ambulance {
  id: string;
  vehicleId: string;
  location: GeoPoint;
  status: 'en_route' | 'idle';
  destination?: GeoPoint;
  routeSuggestion?: string;
}
