
"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

type DestinationMapProps = {
  latitude: number;
  longitude: number;
  destinationName: string;
};

const markerIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function DestinationMap({
  latitude,
  longitude,
  destinationName,
}: DestinationMapProps) {
  return (
    <div className="mt-12 overflow-hidden rounded-3xl border shadow-sm">
      <div className="p-6 text-right">
        <h2 className="text-2xl font-bold">
          موقعیت روی نقشه
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          موقعیت جغرافیایی {destinationName}
        </p>
      </div>

      <MapContainer
        center={[latitude, longitude]}
        zoom={12}
        scrollWheelZoom
        style={{
          height: "400px",
          width: "100%",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker
          position={[latitude, longitude]}
          icon={markerIcon}
        >
          <Popup>{destinationName}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
