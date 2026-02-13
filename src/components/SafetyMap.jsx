import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { SAFE_PLACES, SAFE_ROUTES } from '../data/mockData';
import L from 'leaflet';

// Fix for default Leaflet marker icons in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Component to handle user location
const LocationMarker = () => {
    const [position, setPosition] = useState(null);
    const map = useMap();

    useEffect(() => {
        map.locate().on("locationfound", function (e) {
            setPosition(e.latlng);
            map.flyTo(e.latlng, map.getZoom());
            // Create a pulsating circle for user location
            L.circle(e.latlng, {
                radius: e.accuracy / 2,
                color: '#4a90e2',
                fillColor: '#4a90e2',
                fillOpacity: 0.2
            }).addTo(map);
        });
    }, [map]);

    return position === null ? null : (
        <Marker position={position}>
            <Popup>You are here</Popup>
        </Marker>
    );
};

// Custom Hook to trigger resize
const ResizeMap = () => {
    const map = useMap();
    React.useEffect(() => {
        setTimeout(() => {
            map.invalidateSize();
        }, 100);
    }, [map]);
    return null;
};

// Button to fly to demo location
const DemoButton = () => {
    const map = useMap();
    const sfCoords = [37.7749, -122.4194];

    return (
        <button
            className="btn btn-primary"
            style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                zIndex: 1000,
                fontSize: '0.8rem'
            }}
            onClick={(e) => {
                e.stopPropagation(); // Prevent map click
                map.flyTo(sfCoords, 14);
            }}
        >
            📍 View Demo Data (SF)
        </button>
    );
};

const SafetyMap = () => {
    const defaultPosition = [37.7749, -122.4194]; // SF Default

    return (
        <div style={{ height: 'calc(100vh - 80px)', width: '100%', position: 'relative' }}>
            <MapContainer
                center={defaultPosition}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
            >
                <ResizeMap />
                <LocationMarker />
                <DemoButton />

                {/* Dark Mode Map Tiles */}
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {/* Safe Places Markers */}
                {SAFE_PLACES.map((place) => (
                    <Marker
                        key={place.id}
                        position={[place.coordinates[1], place.coordinates[0]]}
                    >
                        <Popup>
                            <div style={{ color: 'black' }}>
                                <strong style={{ fontSize: '1.1rem' }}>{place.name}</strong><br />
                                <span>{place.type}</span><br />
                                <small>{place.description}</small>
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {/* Safe Routes Lines */}
                {SAFE_ROUTES.map((route) => (
                    <Polyline
                        key={route.id}
                        positions={route.path}
                        pathOptions={{ color: route.color, weight: 5, opacity: 0.7, dashArray: '10, 5' }}
                    >
                        <Popup>
                            <span style={{ color: 'black' }}><strong>{route.name}</strong><br />Safe Route (Well Lit)</span>
                        </Popup>
                    </Polyline>
                ))}

            </MapContainer>

            {/* Overlay Legend */}
            <div className="glass" style={{ position: 'absolute', top: '20px', right: '20px', padding: '1rem', borderRadius: 'var(--radius-sm)', width: '250px', zIndex: 1000 }}>
                <h4 style={{ marginBottom: '0.5rem' }}>Safety Index</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#3388ff', boxShadow: '0 0 5px #3388ff' }}></div>
                    <span style={{ fontSize: '0.8rem' }}>Safe Haven</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#4a90e2', border: '2px solid white' }}></div>
                    <span style={{ fontSize: '0.8rem' }}>You</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <div style={{ width: '20px', height: '4px', background: '#00ff88' }}></div>
                    <span style={{ fontSize: '0.8rem' }}>Safe Walking Route</span>
                </div>
                <p style={{ fontSize: '0.7rem', marginTop: '0.5rem', color: '#aaa' }}>Map Source: OpenStreetMap (No Key Required)</p>
            </div>
        </div>
    );
};

export default SafetyMap;
