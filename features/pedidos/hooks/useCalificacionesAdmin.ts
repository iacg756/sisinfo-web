import { useState, useCallback } from 'react';
import { calificacionService } from '../services/calificacion.service';
import { Calificacion } from '@/types/calificacion.type';
import { PaginationMeta } from '@/types';

interface FetchCalificacionesParams {
    page?: number;
    limit?: number;
    search?: string;
    filter?: Record<string, any>;
}

export function useCalificacionesAdmin() {
    const [calificaciones, setCalificaciones] = useState<Calificacion[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | undefined>(undefined);

    const fetchCalificaciones = useCallback(async (params: FetchCalificacionesParams = {}) => {
        setLoading(true);
        setError(null);
        try {
            const response = await calificacionService.findAll(params);
            setCalificaciones(response.data);
            setPaginationMeta(response.meta);
        } catch (err: any) {
            setError(err.message || 'Error al cargar calificaciones');
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        calificaciones,
        loading,
        error,
        paginationMeta,
        fetchCalificaciones,
    };
}
