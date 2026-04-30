import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const getVehicleIcon = (type) => {
  const urls = {
    'Ambulance': 'https://img.icons8.com/color/48/000000/ambulance.png',
    'Bike': 'https://img.icons8.com/color/48/000000/motorcycle.png',
    'Scooty': 'https://img.icons8.com/color/48/000000/scooter.png',
    'Car': 'https://img.icons8.com/color/48/000000/car.png',
    'Tractor': 'https://img.icons8.com/color/48/000000/tractor.png',
    'Truck': 'https://img.icons8.com/color/48/000000/truck.png'
  };
  return new L.Icon({
    iconUrl: urls[type] || 'https://img.icons8.com/color/48/000000/car.png',
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};

const MapUpdater = ({ center, bounds }) => {
  const map = useMap();
  useEffect(() => {
    if (bounds && bounds.length > 0) {
      map.fitBounds(bounds, { padding: [50, 50] });
    } else if (center && center[0] && center[1]) {
      map.flyTo(center, 15);
    }
  }, [center, bounds, map]);
  return null;
};

const OSMMap = ({ mapCenter, pickup, drop, routeCoords, driverLocation, nearbyVehicles, vehicleType }) => {
  return (
    <MapContainer center={mapCenter} zoom={13} className="h-full w-full z-0">
      <TileLayer 
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
        maxZoom={19}
      />
      <MapUpdater center={mapCenter} bounds={routeCoords?.length > 0 ? routeCoords : null} />
      
      {pickup?.lat && (
        <Marker position={[pickup.lat, pickup.lng]}>
          <Popup>Pickup Location</Popup>
        </Marker>
      )}
      {drop?.lat && (
        <Marker position={[drop.lat, drop.lng]}>
          <Popup>Drop Location</Popup>
        </Marker>
      )}
      {routeCoords?.length > 0 && (
        <Polyline positions={routeCoords} color="#0284c7" weight={5} opacity={0.8} />
      )}
      {driverLocation && (
        <Marker position={driverLocation} icon={getVehicleIcon(vehicleType)}>
          <Popup>Your Driver</Popup>
        </Marker>
      )}
      {nearbyVehicles && nearbyVehicles.map(v => (
        <Marker key={v.id} position={[v.lat, v.lng]} icon={getVehicleIcon(vehicleType)}>
          <Popup>Nearby {vehicleType}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default OSMMap;
