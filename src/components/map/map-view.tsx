
'use client';

import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import type { Ambulance, Hospital, TrafficLight } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

interface MapViewProps {
  ambulances: Ambulance[];
  trafficLights: TrafficLight[];
  hospitals: Hospital[];
  loading: boolean;
}

const containerStyle = {
  width: '100%',
  height: '100%'
};

const defaultCenter = {
  lat: 40.730610,
  lng: -73.935242 // NYC
};

const mapStyles = [
    {
        "featureType": "all",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#7c93a3"
            },
            {
                "lightness": "-10"
            }
        ]
    },
    {
        "featureType": "administrative.country",
        "elementType": "geometry",
        "stylers": [
            {
                "visibility": "on"
            }
        ]
    },
    {
        "featureType": "administrative.country",
        "elementType": "geometry.stroke",
        "stylers": [
            {
                "color": "#a0a4a5"
            }
        ]
    },
    {
        "featureType": "administrative.province",
        "elementType": "geometry.stroke",
        "stylers": [
            {
                "color": "#a0a4a5"
            }
        ]
    },
    {
        "featureType": "landscape",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#f2f2f2"
            }
        ]
    },
    {
        "featureType": "landscape.man_made",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#f2f2f2"
            }
        ]
    },
    {
        "featureType": "poi",
        "elementType": "all",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "road",
        "elementType": "all",
        "stylers": [
            {
                "saturation": -100
            },
            {
                "lightness": 45
            },
            {
                "visibility": "simplified"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "all",
        "stylers": [
            {
                "visibility": "simplified"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#ffffff"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "labels.text",
        "stylers": [
            {
                "color": "#4e4e4e"
            }
        ]
    },
    {
        "featureType": "road.arterial",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#787878"
            }
        ]
    },
    {
        "featureType": "road.arterial",
        "elementType": "labels.icon",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "transit",
        "elementType": "all",
        "stylers": [
            {
                "visibility": "simplified"
            }
        ]
    },
    {
        "featureType": "transit.station.airport",
        "elementType": "labels.icon",
        "stylers": [
            {
                "hue": "#0a00ff"
            },
            {
                "saturation": "-77"
            },
            {
                "gamma": "2.15"
            },
            {
                "lightness": "12"
            }
        ]
    },
    {
        "featureType": "transit.station.rail",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#43321e"
            }
        ]
    },
    {
        "featureType": "transit.station.rail",
        "elementType": "labels.icon",
        "stylers": [
            {
                "hue": "#ff6c00"
            },
            {
                "lightness": "4"
            },
            {
                "gamma": "0.75"
            },
            {
                "saturation": "-68"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "all",
        "stylers": [
            {
                "color": "#eaf6f8"
            },
            {
                "visibility": "on"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#c7e4f3"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "lightness": "-49"
            },
            {
                "saturation": "-53"
            },
            {
                "gamma": "0.79"
            }
        ]
    }
];

const getTrafficLightIcon = (status: TrafficLight['status']) => {
    const colors = {
        'red': '#ef4444',
        'yellow': '#f59e0b',
        'green': '#22c55e',
        'normal': '#9ca3af'
    };
    const color = colors[status] || colors['normal'];
    return {
        path: 'M14 2c1.1 0 2 .9 2 2v1l-1.3 1.3c-.1-.2-.3-.3-.4-.5L14 5.5V4c0-.6-.4-1-1-1s-1 .4-1 1v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L10 5.5V4c0-1.1.9-2 2-2h2zM7 7c-.6 0-1 .4-1 1v1.5L4.7 11c-.1-.2-.3-.3-.4-.5L4 10.5V8c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L7 7.5V7zm-4 7c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L7 13.5V14c-.6 0-1 .4-1 1s.4 1 1 1v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L4 17.5V15c0-1.1-.9-2-2-2zm7-7c1.1 0 2 .9 2 2v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L10 10.5V8c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L13.5 7H13c-.6 0-1 .4-1 1zm7 0c1.1 0 2 .9 2 2v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L17 10.5V8c0-1.1-.9-2-2-2h-.5l-1.3 1.3c.2.1.3.3.5.4L13.5 7H14c.6 0 1 .4 1 1zm-7 7c1.1 0 2 .9 2 2v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L10 17.5V15c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L13.5 14H13c-.6 0-1 .4-1 1s.4 1 1 1v1.5l-1.3 1.3c-.1-.2-.3-.4-.5L10 20.5V18c0-1.1.9-2 2-2zM21 12v-1.5l-1.3-1.3c-.1.2-.3.3-.4.5L19.5 10V8c0-.6-.4-1-1-1s-1 .4-1 1v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L15.5 10V8c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v1.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L8.5 10V8c0-1.1-.9-2-2-2s-2 .9-2 2v2.5l-1.3 1.3c-.1-.2-.3-.3-.4-.5L2.5 13V11c0-1.1.9-2 2-2h.5l1.3 1.3c-.2.1-.3.3-.5.4L6 10.5V11H5c-.6 0-1 .4-1 1s.4 1 1 1h1.5l1.3-1.3c.1.2.3.3.4.5L9.5 13H11c1.1 0 2-.9 2-2v-1.5l1.3-1.3c.1.2.3.3.4.5L16.5 10h1c.6 0 1 .4 1 1s-.4 1-1 1h-1.5l-1.3-1.3c-.1.2-.3.3-.4.5L12.5 13H14c1.1 0 2-.9 2-2v-1.5l1.3-1.3c.1.2.3.3.4.5L18.5 10h1c.6 0 1 .4 1 1s-.4 1-1 1h-1.5l-1.3-1.3c-.1.2-.3.3-.4.5L15.5 13H17c1.1 0 2-.9 2-2v-1.5l1.3-1.3c.1.2.3.3.4.5L21.5 10H22c.6 0 1 .4 1 1s-.4 1-1 1h-1z',
        fillColor: color,
        fillOpacity: 1,
        strokeWeight: 0,
        rotation: 0,
        scale: 1.5,
        anchor: { x: 12, y: 12 },
    };
};

const ambulanceIcon = {
  path: 'M19 8.5c0-3-2.5-5.5-5.5-5.5S8 5.5 8 8.5c0 1.2.4 2.3 1.1 3.2L3.5 17H2v3h2.5c.3 0 .5-.2.5-.5V18h13v1.5c0 .3.2.5.5.5H21v-3h-1.5l-5.6-5.3c.7-.9 1.1-2 1.1-3.2zm-11 0c0-1.9 1.6-3.5 3.5-3.5S15 6.6 15 8.5 13.4 12 11.5 12 8 10.4 8 8.5zM6 15h11v-1.5H6V15z',
  fillColor: 'hsl(199 79% 55%)',
  fillOpacity: 1,
  strokeWeight: 0,
  scale: 1.5,
  anchor: { x: 12, y: 12 },
};

const hospitalIcon = {
    path: 'M16 14h-3v3h-2v-3H8v-2h3V9h2v3h3v2zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z',
    fillColor: '#dc2626',
    fillOpacity: 1,
    strokeWeight: 0,
    scale: 1.5,
    anchor: { x: 12, y: 12 },
};

export function MapView({ ambulances, trafficLights, hospitals, loading }: MapViewProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''
  });

  const [selected, setSelected] = useState<any>(null);

  if (loadError) {
    return <div>Error loading maps. Please ensure your API key is correct.</div>;
  }
  
  const center = ambulances.length > 0 ? { lat: ambulances[0].location.latitude, lng: ambulances[0].location.longitude } : defaultCenter;

  return (
    <>
      {(loading || !isLoaded) && (
        <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-[1001]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="ml-4 text-lg font-semibold">Loading Map Data...</p>
        </div>
      )}
      {isLoaded && (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={12}
          options={{
            styles: mapStyles,
            disableDefaultUI: true,
            zoomControl: true,
          }}
        >
          {hospitals.map((hospital) => (
            <Marker
              key={hospital.id}
              position={{ lat: hospital.location.latitude, lng: hospital.location.longitude }}
              icon={hospitalIcon}
              onClick={() => setSelected({type: 'hospital', data: hospital})}
            />
          ))}
          {trafficLights.map((light) => (
            <Marker
              key={light.id}
              position={{ lat: light.location.latitude, lng: light.location.longitude }}
              icon={getTrafficLightIcon(light.status)}
              onClick={() => setSelected({type: 'traffic_light', data: light})}
            />
          ))}
          {ambulances.map((ambulance) => (
            <Marker
              key={ambulance.id}
              position={{ lat: ambulance.location.latitude, lng: ambulance.location.longitude }}
              icon={ambulanceIcon}
              onClick={() => setSelected({type: 'ambulance', data: ambulance})}
            />
          ))}

          {selected && (
            <InfoWindow
              position={{ lat: selected.data.location.latitude, lng: selected.data.location.longitude }}
              onCloseClick={() => setSelected(null)}
            >
              <div>
                {selected.type === 'hospital' && <h4>{selected.data.name}</h4>}
                {selected.type === 'traffic_light' && <h4>{selected.data.intersectionName}</h4>}
                {selected.type === 'ambulance' && <h4>Ambulance {selected.data.vehicleId}</h4>}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      )}
    </>
  );
}
