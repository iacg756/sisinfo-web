import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { mapService } from '@/features/checkout/services/map.service';
import { useTheme } from 'next-themes';
import { STORE_LOCATION } from '@/constants/location';

export interface Location {
    lat: number;
    lng: number;
}

interface UseDisplayOnlyLocationMapProps {
    customerLocation: Location;
}

export const useDisplayOnlyLocationMap = ({ customerLocation }: UseDisplayOnlyLocationMapProps) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const { resolvedTheme } = useTheme();

    useEffect(() => {
        if (map.current || !mapContainer.current || !customerLocation) return;

        const currentStyle = (resolvedTheme === 'dark')
            ? mapService.getDarkStyle()
            : mapService.getLightStyle();

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: currentStyle,
            center: [customerLocation.lng, customerLocation.lat],
            zoom: 13
        });

        map.current.addControl(new maplibregl.NavigationControl(), 'top-right');

        // Customer Marker
        new maplibregl.Marker({ color: "#EA4335" })
            .setLngLat([customerLocation.lng, customerLocation.lat])
            .setPopup(new maplibregl.Popup().setText("Ubicación del Cliente"))
            .addTo(map.current);

        // Store Marker
        new maplibregl.Marker({ color: "#4285F4" })
            .setLngLat([STORE_LOCATION.lng, STORE_LOCATION.lat])
            .setPopup(new maplibregl.Popup().setText("Ubicación de la Tienda"))
            .addTo(map.current);
        
        // Fit bounds
        const bounds = new maplibregl.LngLatBounds();
        bounds.extend([customerLocation.lng, customerLocation.lat]);
        bounds.extend([STORE_LOCATION.lng, STORE_LOCATION.lat]);
        map.current.fitBounds(bounds, { padding: 80 });

    }, [customerLocation, resolvedTheme]);

    // Update map style when theme changes
    useEffect(() => {
        if (!map.current) return;

        const newStyle = (resolvedTheme === 'dark')
            ? mapService.getDarkStyle()
            : mapService.getLightStyle();

        map.current.setStyle(newStyle);

    }, [resolvedTheme]);


    return {
        mapContainer,
    };
};
