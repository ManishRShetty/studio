'use client';

import { Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import type { Ambulance, Hospital, TrafficLight } from '@/lib/types';
import { Ambulance as AmbulanceIcon, Hospital as HospitalIcon, Loader2 } from 'lucide-react';
import { TrafficLightIcon } from '@/components/icons/traffic-light-icon';

interface MapViewProps {
  ambulances: Ambulance[];
  trafficLights: TrafficLight[];
  hospitals: Hospital[];
  loading: boolean;
}

const mapStyles = [
  { elementType: 'geometry', stylers: [{ color: '#f0f8ff' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#6a7280' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#6a7280' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#e5e7eb' }] },
  { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#6b9a76' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#e5e7eb' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#d1d5db' }] },
  { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#c7cdd4' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#e2e8f0' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#a2d7f5' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#60a5fa' }] },
];

export function MapView({ ambulances, trafficLights, hospitals, loading }: MapViewProps) {
  const defaultCenter = { lat: 40.730610, lng: -73.935242 }; // NYC

  return (
    <>
      <Map
        defaultCenter={defaultCenter}
        defaultZoom={12}
        mapId="clearpath-map-main"
        fullscreenControl={false}
        streetViewControl={false}
        mapTypeControl={false}
        styles={mapStyles}
        className="transition-all duration-500"
      >
        {hospitals.map((hospital) => (
          <AdvancedMarker
            key={hospital.id}
            position={{ lat: hospital.location.latitude, lng: hospital.location.longitude }}
            title={hospital.name}
          >
             <Pin background={'#DC2626'} glyphColor={'#FFFFFF'} borderColor={'#DC2626'}>
                <HospitalIcon className="h-5 w-5" />
             </Pin>
          </AdvancedMarker>
        ))}
        {trafficLights.map((light) => (
          <AdvancedMarker
            key={light.id}
            position={{ lat: light.location.latitude, lng: light.location.longitude }}
            title={light.intersectionName}
          >
            <TrafficLightIcon status={light.status} className="w-8 h-8"/>
          </AdvancedMarker>
        ))}
        {ambulances.map((ambulance) => (
          <AdvancedMarker
            key={ambulance.id}
            position={{ lat: ambulance.location.latitude, lng: ambulance.location.longitude }}
            title={`Ambulance ${ambulance.vehicleId}`}
          >
            <div className="p-2 bg-primary rounded-full shadow-lg animate-pulse">
                <AmbulanceIcon className="h-6 w-6 text-primary-foreground" />
            </div>
          </AdvancedMarker>
        ))}
      </Map>
      {loading && (
        <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="ml-4 text-lg font-semibold">Loading Map Data...</p>
        </div>
      )}
    </>
  );
}
