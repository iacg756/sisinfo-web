"use client";

import {useState, useCallback} from "react";
import {Alerta, CreateAlertaDto} from "@/types";
import {alertasService} from "@/features/alertas/services/alertas.service";

export function useAlertas() {
    const [alertas, setAlertas] = useState<Alerta[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAlertas = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await alertasService.getAllAlertas();//TODO By user ID
            setAlertas(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al cargar alertas');
        } finally {
            setLoading(false);
        }
    }, []);

    const createAlerta = useCallback(async (data: CreateAlertaDto) => {
        setLoading(true);
        setError(null);
        try {
            const newAlerta = await alertasService.createAlerta(data);
            setAlertas(prev => [...prev, newAlerta]);
            return newAlerta;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al crear alerta');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteAlerta = useCallback(async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await alertasService.deleteAlerta(id);
            setAlertas(prev => prev.filter(a => a.alerta_Id !== id));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al eliminar alerta');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        alertas,
        loading,
        error,
        fetchAlertas,
        createAlerta,
        deleteAlerta,
        clearError,
    };
}
