"use client";

import { useState, useCallback } from "react";
import { Producto } from "@/types";
import { productosClienteService } from "../services/productos.service";

export const useProductos = () => {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProductos = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await productosClienteService.getAllProductos();
            setProductos(data);
        } catch (err) {
            setError("Error al cargar los productos");
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        productos,
        loading,
        error,
        fetchProductos,
        clearError,
    };
};
