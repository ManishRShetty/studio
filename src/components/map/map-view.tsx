
'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { Ambulance, Hospital, TrafficLight } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import L from 'leaflet';

interface MapViewProps {
  ambulances: Ambulance[];
  trafficLights: TrafficLight[];
  hospitals: Hospital[];
  loading: boolean;
}

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%'
};

const defaultCenter: L.LatLngExpression = [40.730610, -73.935242]; // NYC

const createIcon = (svgPath: string, color: string, scale: number = 1.5) => {
    const iconHtml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="24" height="24" style="transform: scale(${scale});">${svgPath}</svg>`;
    return L.divIcon({
        html: iconHtml,
        className: 'bg-transparent border-0',
        iconSize: [24 * scale, 24 * scale],
        iconAnchor: [12 * scale, 12 * scale],
    });
};

const ambulanceSvgPath = 'M19 8.5c0-3-2.5-5.5-5.5-5.5S8 5.5 8 8.5c0 1.2.4 2.3 1.1 3.2L3.5 17H2v3h2.5c.3 0 .5-.2.5-.5V18h13v1.5c0 .3.2.5.5.5H21v-3h-1.5l-5.6-5.3c.7-.9 1.1-2 1.1-3.2zm-11 0c0-1.9 1.6-3.5 3.5-3.5S15 6.6 15 8.5 13.4 12 11.5 12 8 10.4 8 8.5zM6 15h11v-1.5H6V15z';
const hospitalSvgPath = 'M16 14h-3v3h-2v-3H8v-2h3V9h2v3h3v2zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z';
const trafficLightSvgPath = 'M14 2c1.1 0 2 .9 2 2v1l-1.3 1.3c-.1-.2-.3-.3-.4-.5L14 5.5V4c0-.6-.4-1-1-1s-1 .4-1 1v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L10 5.5V4c0-1.1.9-2 2-2h2zM7 7c-.6 0-1 .4-1 1v1.5L4.7 11c-.1-.2-.3-.3-.4-.5L4 10.5V8c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L7 7.5V7zm-4 7c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L7 13.5V14c-.6 0-1 .4-1 1s.4 1 1 1v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L4 17.5V15c0-1.1-.9-2-2-2zm7-7c1.1 0 2 .9 2 2v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L10 10.5V8c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L13.5 7H13c-.6 0-1 .4-1 1zm7 0c1.1 0 2 .9 2 2v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L17 10.5V8c0-1.1-.9-2-2-2h-.5l-1.3 1.3c.2.1.3.3.5.4L13.5 7H14c.6 0 1 .4 1 1zm-7 7c1.1 0 2 .9 2 2v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L10 17.5V15c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L13.5 14H13c-.6 0-1 .4-1 1s.4 1 1 1v1.5l-1.3 1.3c-.1-.2-.3-.4-.5L10 20.5V18c0-1.1.9-2 2-2zM21 12v-1.5l-1.3-1.3c-.1.2-.3.3-.4.5L19.5 10V8c0-.6-.4-1-1-1s-1 .4-1 1v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L15.5 10V8c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L8.5 10V8c0-1.1-.9-2-2-2s-2 .9-2 2v2.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L2.5 13V11c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L6 10.5V11H5c-.6 0-1 .4-1 1s.4 1 1 1h1.5l1.3-1.3c.1.2.3.3.4.5L9.5 13H11c1.1 0 2-.9 2-2v-1.5l1.3-1.3c.1.2.3.3.4.5L16.5 10h1c.6 0 1 .4 1 1s-.4 1-1 1h-1.5l-1.3-1.3c-.1.2-.3.3-.4.5L12.5 13H14c1.1 0 2-.9 2-2v-1.5l1.3-1.3c.1.2.3.3.4.5L18.5 10h1c.6 0 1 .4 1 1s-.4 1-1 1h-1.5l-1.3-1.3c-.1.2-.3.3-.4.5L15.5 13H17c1.1 0 2-.9 2-2v-1.5l1.3-1.3c.1.2.3.3.4.5L21.5 10H22c.6 0 1 .4 1 1s-.4 1-1 1h-1z';


const getTrafficLightIcon = (status: TrafficLight['status']) => {
    const colors = {
        'red': '#ef4444',
        'yellow': '#f59e0b',
        'green': '#22c55e',
        'normal': '#9ca3af'
    };
    return createIcon(trafficLightSvgPath, colors[status] || colors['normal']);
};

const ambulanceIcon = createIcon(ambulanceSvgPath, 'hsl(199 79% 55%)');
const hospitalIcon = createIcon(hospitalSvgPath, '#dc2626');


export function MapView({ ambulances, trafficLights, hospitals, loading }: MapViewProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
     return (
        <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-[1001]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="ml-4 text-lg font-semibold">Loading Map...</p>
        </div>
      );
  }
  
  const center = ambulances.length > 0 ? [ambulances[0].location.latitude, ambulances[0].location.longitude] as L.LatLngExpression : defaultCenter;

  return (
    <>
      {loading && (
        <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-[1001]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="ml-4 text-lg font-semibold">Loading Map Data...</p>
        </div>
      )}
      <MapContainer
        style={containerStyle}
        center={center}
        zoom={12}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {hospitals.map((hospital) => (
          <Marker
            key={hospital.id}
            position={[hospital.location.latitude, hospital.location.longitude]}
            icon={hospitalIcon}
          >
             <Popup>{hospital.name}</Popup>
          </Marker>
        ))}
        {trafficLights.map((light) => (
          <Marker
            key={light.id}
            position={[light.location.latitude, light.location.longitude]}
            icon={getTrafficLightIcon(light.status)}
          >
            <Popup>{light.intersectionName}</Popup>
          </Marker>
        ))}
        {ambulances.map((ambulance) => (
          <Marker
            key={ambulance.id}
            position={[ambulance.location.latitude, ambulance.location.longitude]}
            icon={ambulanceIcon}
          >
            <Popup>Ambulance {ambulance.vehicleId}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </>
  );
}

