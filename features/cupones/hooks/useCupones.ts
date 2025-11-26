import { useState, useCallback } from "react";
import { Cupon_Descuento, CreateCuponDescuentoDto, UpdateCuponDescuentoDto, PaginationMeta } from "@/types";
import { cuponesService } from "../services/cupones.service";
import { PaginationQueryDto } from "@/types/pagination-query.dto.type";

interface UseCuponesReturn {
    cupones: Cupon_Descuento[];
    paginationMeta: PaginationMeta | null;
    loading: boolean;
    error: string | null;
    fetchCupones: (params?: PaginationQueryDto) => Promise<void>;
    createCupon: (data: CreateCuponDescuentoDto) => Promise<void>;
    updateCupon: (id: number, data: UpdateCuponDescuentoDto) => Promise<void>;
    deleteCupon: (id: number) => Promise<void>;
    clearError: () => void;
}

export const useCupones = (): UseCuponesReturn => {
    const [cupones, setCupones] = useState<Cupon_Descuento[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const clearError = useCallback(() => setError(null), []);

    const fetchCupones = useCallback(async (params?: PaginationQueryDto) => {
        setLoading(true);
        setError(null);
        try {
            const response = await cuponesService.getAllCupones(params);
            setCupones(response.data);
            setPaginationMeta(response.meta);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Error al cargar cupones");
            }
        } finally {
            setLoading(false);
        }
    }, []);

    const createCupon = useCallback(async (data: CreateCuponDescuentoDto) => {
        setLoading(true);
        setError(null);
        try {
            const newCupon = await cuponesService.createCupon(data);
            setCupones((prev) => [newCupon, ...prev]);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Error al crear cupón");
            }
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const updateCupon = useCallback(async (id: number, data: UpdateCuponDescuentoDto) => {
        setLoading(true);
        setError(null);
        try {
            const updatedCupon = await cuponesService.updateCupon(id, data);
            setCupones((prev) => prev.map((c) => (c.id === id ? updatedCupon : c)));
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Error al actualizar cupón");
            }
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteCupon = useCallback(async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await cuponesService.deleteCupon(id);
            setCupones((prev) => prev.filter((c) => c.id !== id));
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Error al eliminar cupón");
            }
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        cupones,
        paginationMeta,
        loading,
        error,
        fetchCupones,
        createCupon,
        updateCupon,
        deleteCupon,
        clearError,
    };
};
