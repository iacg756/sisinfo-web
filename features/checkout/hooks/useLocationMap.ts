import { useEffect, useRef, useState, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const openStreetMapStyle = {
    version: 8,
    sources: {
        osm: {
            type: 'raster',
            tiles: ['https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '&copy; OpenStreetMap Contributors',
        },
    },
    layers: [
        {
            id: 'osm',
            type: 'raster',
            source: 'osm',
        },
    ],
};

export interface Location {
    lat: number;
    lng: number;
}

interface UseLocationMapProps {
    onLocationSelect: (location: Location | null) => void;
}

export const useLocationMap = ({ onLocationSelect }: UseLocationMapProps) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const marker = useRef<maplibregl.Marker | null>(null);
    
    // Coordenadas iniciales (Cochabamba)
    const [initialLng] = useState(-66.1568);
    const [initialLat] = useState(-17.3895);
    const [initialZoom] = useState(14);
    
    const [hasMarker, setHasMarker] = useState(false);

    // 1. Lógica para crear el PIN HTML (SVG)
    const createPinElement = useCallback(() => {
        const el = document.createElement('div');
        el.className = 'custom-map-marker';
        el.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="#EA4335">
            <path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.802 8.397 8 16.398 4.198-8.001 8-12.201 8-16.398 0-4.199-3.802-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/>
          </svg>
        `;
        el.style.width = '30px';
        el.style.height = '30px';
        el.style.position = 'absolute';
        el.style.transform = 'translate(-50%, -100%)';
        return el;
    }, []);

    // 2. Función para añadir o mover el marcador
    const addOrUpdateMarker = useCallback((lng: number, lat: number) => {
        if (!map.current) return;

        if (marker.current) {
            marker.current.setLngLat([lng, lat]);
        } else {
            marker.current = new maplibregl.Marker({ 
                element: createPinElement(),
                draggable: true   
            })
            .setLngLat([lng, lat])
            .addTo(map.current);

            // Escuchar cuando terminan de arrastrar el marcador
            marker.current.on('dragend', () => {
                const newPos = marker.current?.getLngLat();
                if (newPos) {
                    onLocationSelect({ lat: newPos.lat, lng: newPos.lng });
                }
            });
        }

        setHasMarker(true);
        onLocationSelect({ lat, lng });
    }, [createPinElement, onLocationSelect]);

    // 3. Inicialización del mapa
    useEffect(() => {
        if (map.current) return; 
        if (!mapContainer.current) return;

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: openStreetMapStyle, // Usamos el objeto de estilo
            center: [initialLng, initialLat],
            zoom: initialZoom
        });

        map.current.addControl(new maplibregl.NavigationControl(), 'top-right');

        map.current.on('click', (e) => {
            addOrUpdateMarker(e.lngLat.lng, e.lngLat.lat);
        });

    }, [initialLng, initialLat, initialZoom, addOrUpdateMarker]);

    // 4. Función para eliminar el marcador
    const removeMarker = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        
        if (marker.current) {
            marker.current.remove();
            marker.current = null;
            setHasMarker(false);
            onLocationSelect(null);
        }
    };

    return {
        mapContainer, 
        hasMarker,   
        removeMarker 
    };
};