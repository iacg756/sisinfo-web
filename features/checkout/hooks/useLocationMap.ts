import { useEffect, useRef, useState, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { mapService } from '@/features/checkout/services/map.service';
import { useTheme } from 'next-themes';
import { STORE_LOCATION } from '@/constants/location';

export interface Location {
    lat: number;
    lng: number;
}

interface UseLocationMapProps {
    onLocationSelect: (location: Location | null) => void;
    initialLocation?: Location | null;
}

export const useLocationMap = ({ onLocationSelect, initialLocation }: UseLocationMapProps) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const marker = useRef<maplibregl.Marker | null>(null);
    const storeMarker = useRef<maplibregl.Marker | null>(null);
    const { theme, resolvedTheme } = useTheme();

    // Coordenadas iniciales (Cochabamba)
    const [initialLng] = useState(initialLocation?.lng || -66.14662023519244);
    const [initialLat] = useState(initialLocation?.lat || -17.37158102429531);
    const [initialZoom] = useState(13);

    const [hasMarker, setHasMarker] = useState(!!initialLocation);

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

    // Create Store Pin Element
    const createStorePinElement = useCallback(() => {
        const el = document.createElement('div');
        el.className = 'store-map-marker';
        el.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="#4285F4">
             <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
        `;
        el.style.width = '30px';
        el.style.height = '30px';
        el.style.position = 'absolute';
        el.style.transform = 'translate(-50%, -100%)';
        // Add tooltip or label if needed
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

        const currentStyle = (resolvedTheme === 'dark')
            ? mapService.getDarkStyle()
            : mapService.getLightStyle();

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: currentStyle,
            center: [initialLng, initialLat],
            zoom: initialZoom
        });

        map.current.addControl(new maplibregl.NavigationControl(), 'top-right');

        // Add Store Marker
        storeMarker.current = new maplibregl.Marker({
            element: createStorePinElement(),
        })
            .setLngLat([STORE_LOCATION.lng, STORE_LOCATION.lat])
            .addTo(map.current);

        // Add Initial Marker if exists
        if (initialLocation) {
            marker.current = new maplibregl.Marker({
                element: createPinElement(),
                draggable: true
            })
                .setLngLat([initialLocation.lng, initialLocation.lat])
                .addTo(map.current);

            marker.current.on('dragend', () => {
                const newPos = marker.current?.getLngLat();
                if (newPos) {
                    onLocationSelect({ lat: newPos.lat, lng: newPos.lng });
                }
            });
        }

        map.current.on('click', (e) => {
            addOrUpdateMarker(e.lngLat.lng, e.lngLat.lat);
        });

    }, [initialLng, initialLat, initialZoom, addOrUpdateMarker, createStorePinElement, resolvedTheme, initialLocation]);

    // Update map style when theme changes
    useEffect(() => {
        if (!map.current) return;

        const newStyle = (resolvedTheme === 'dark')
            ? mapService.getDarkStyle()
            : mapService.getLightStyle();

        map.current.setStyle(newStyle);

    }, [resolvedTheme]);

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
