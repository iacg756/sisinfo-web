"use client";

import React from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocationMap, Location } from '../hooks/useLocationMap';

interface LocationMapProps {
  onLocationSelect: (location: Location | null) => void;
  initialLocation?: Location | null;
}

export const LocationMap: React.FC<LocationMapProps> = ({ onLocationSelect, initialLocation }) => {
  const { mapContainer, hasMarker, removeMarker } = useLocationMap({ onLocationSelect, initialLocation });

  return (
    <div className="w-full h-full rounded-xl overflow-hidden border shadow-sm relative bg-slate-100 group">
      {/* Contenedor del mapa */}
      <div ref={mapContainer} className="w-full" style={{ height: '100%', width: '100%' }} />

      {/* Botón Eliminar */}
      {hasMarker && (
        <div className="absolute top-4 left-4 z-10">
          <Button
            variant="destructive"
            size="sm"
            className="shadow-lg gap-2"
            onClick={removeMarker}
          >
            <Trash2 className="h-4 w-4" />
            Quitar marcador
          </Button>
        </div>
      )}


    </div>
  );
};
