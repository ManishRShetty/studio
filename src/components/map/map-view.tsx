
'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { Ambulance, Hospital, TrafficLight } from '@/lib/types';
import { Ambulance as AmbulanceIcon, Hospital as HospitalIcon, Loader2 } from 'lucide-react';
import { TrafficLightIcon } from '@/components/icons/traffic-light-icon';
import { renderToStaticMarkup } from 'react-dom/server';

interface MapViewProps {
  ambulances: Ambulance[];
  trafficLights: TrafficLight[];
  hospitals: Hospital[];
  loading: boolean;
}

const createIcon = (iconComponent: React.ReactElement) => {
    return L.divIcon({
        html: renderToStaticMarkup(iconComponent),
        className: 'bg-transparent border-none',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
    });
};

const ambulanceMarkerIcon = createIcon(
    <div className="p-2 bg-primary rounded-full shadow-lg animate-pulse">
        <AmbulanceIcon className="h-6 w-6 text-primary-foreground" />
    </div>
);

const hospitalMarkerIcon = createIcon(
     <div className="p-2 bg-red-600 rounded-full shadow-lg">
        <HospitalIcon className="h-5 w-5 text-white" />
    </div>
);

export function MapView({ ambulances, trafficLights, hospitals, loading }: MapViewProps) {
  const defaultCenter: [number, number] = [40.730610, -73.935242]; // NYC

  if (typeof window === 'undefined') {
    return null;
  }

  return (
    <>
      <MapContainer center={defaultCenter} zoom={12} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {hospitals.map((hospital) => (
          <Marker
            key={hospital.id}
            position={[hospital.location.latitude, hospital.location.longitude]}
            icon={hospitalMarkerIcon}
          >
             <Popup>{hospital.name}</Popup>
          </Marker>
        ))}
        {trafficLights.map((light) => (
           <Marker
            key={light.id}
            position={[light.location.latitude, light.location.longitude]}
            icon={createIcon(<TrafficLightIcon status={light.status} className="w-8 h-8"/>)}
          >
            <Popup>{light.intersectionName}</Popup>
          </Marker>
        ))}
        {ambulances.map((ambulance) => (
          <Marker
            key={ambulance.id}
            position={[ambulance.location.latitude, ambulance.location.longitude]}
            icon={ambulanceMarkerIcon}
          >
             <Popup>Ambulance {ambulance.vehicleId}</Popup>
          </Marker>
        ))}
      </MapContainer>
      {loading && (
        <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-[1001]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="ml-4 text-lg font-semibold">Loading Map Data...</p>
        </div>
      )}
    </>
  );
}
