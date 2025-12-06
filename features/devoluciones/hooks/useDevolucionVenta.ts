"use client";

import { useState, useCallback } from "react";
import { devolucionesService } from "../services/devoluciones.service";
import { CreateDevolucionDto, Devolucion } from "@/types";
import { useToast } from "@/hooks/use-toast";

export function useDevolucionVenta() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { toast } = useToast();

    const createDevolucionVenta = useCallback(async (data: CreateDevolucionDto) => {
        setLoading(true);
        setError(null);
        try {
            const result = await devolucionesService.createDevolucion(data);
            toast({
                title: "Solicitud de Devolución Creada",
                description: "La solicitud ha sido enviada y está pendiente de aprobación.",
            });
            return result;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || "Error al crear la solicitud de devolución.";
            setError(errorMessage);
            toast({
                title: "Error",
                description: errorMessage,
                variant: "destructive",
            });
            throw err;
        } finally {
            setLoading(false);
        }
    }, [toast]);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        loading,
        error,
        createDevolucionVenta,
        clearError,
    };
}
