"use client";

import { useCallback } from "react";
import { SortOrder } from "@/types";
import { useProductos } from "@/features/productos/hooks/useProductos";
import { useCarritoContext } from "@/features/carrito/context/CarritoContext";

export function useCarrito() {
    const {
        detallesCarrito,
        loading,
        error,
        totalItems,
        subtotal,
        tax,
        total,
        addProductToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        reloadCarrito,
        clearError
    } = useCarritoContext();

    const {
        productos,
        paginationMeta,
        loading: productosLoading,
        fetchProductos,
    } = useProductos();

    const searchProducts = useCallback((search: string, page: number = 1, append: boolean = false) => {
        fetchProductos({
            page,
            limit: 10,
            search,
            searchFields: ["nombre", "codigo", "descripcion"],
            sortField: "nombre",
            sortOrder: SortOrder.ASC,
            filter: { estado_disponibilidad: 'disponible' },
            append,
        });
    }, []);

    return {
        // State from Context
        detallesCarrito,
        loading,
        error,
        totalItems,
        subtotal,
        tax,
        total,

        // Products Search State (Local)
        productos,
        productosLoading,
        paginationMeta,

        // Actions
        addProductToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        searchProducts,
        clearError,
        reloadCarrito,
    };
}