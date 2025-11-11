"use client";

import { useCallback, useState } from "react";
import { Lote, CreateLoteDto, UpdateLoteDto } from "@/types";
import { lotesService } from "@/features/admin/lotes/services/lotes.service";

export function useLotes() {
    const [lotes, setLotes] = useState<Lote[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchLotes = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await lotesService.getAllLotes();
            setLotes(data);
        } catch (err) {
            setError("Error al cargar los lotes");
            console.error("Error fetching lotes:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createLote = async (data: CreateLoteDto) => {
        setLoading(true);
        setError(null);
        try {
            await lotesService.createLote(data);
            await fetchLotes();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al crear el lote");
            console.error("Error creating lote:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const updateLote = async (id: number, data: UpdateLoteDto) => {
        setLoading(true);
        setError(null);
        try {
            await lotesService.updateLote(id, data);
            await fetchLotes();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al actualizar el lote");
            console.error("Error updating lote:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const deleteLote = async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await lotesService.deleteLote(id);
            await fetchLotes();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al eliminar el lote");
            console.error("Error deleting lote:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const clearError = () => {
        setError(null);
    };

    return {
        lotes,
        loading,
        error,
        fetchLotes,
        createLote,
        updateLote,
        deleteLote,
        clearError,
    };
}
