"use client";

import React from 'react';
import { useDisplayOnlyLocationMap, Location } from '@/features/pedidos/hooks/useDisplayOnlyLocationMap';

interface DisplayOnlyLocationMapProps {
    customerLocation: Location;
}

export const DisplayOnlyLocationMap: React.FC<DisplayOnlyLocationMapProps> = ({ customerLocation }) => {
    const { mapContainer } = useDisplayOnlyLocationMap({ customerLocation });

    return (
        <div className="w-full h-full rounded-xl overflow-hidden border shadow-sm relative bg-slate-100 group">
            <div ref={mapContainer} className="w-full" style={{ height: '100%', width: '100%' }} />
        </div>
    );
};
