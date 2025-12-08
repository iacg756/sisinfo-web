import { useState } from 'react';
import { calificacionService } from '../services/calificacion.service';

interface CreateCalificacionData {
    pedido_id: number;
    puntaje: number;
    comentario?: string;
}

export function useCalificaciones() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const createCalificacion = async (data: CreateCalificacionData) => {
        setLoading(true);
        setError(null);
        try {
            const result = await calificacionService.create(data);
            return result;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Error al crear la calificación';
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        createCalificacion,
        loading,
        error,
    };
}
