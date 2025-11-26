"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { Detalle_Carrito, ErrorResponse, Producto, SortOrder } from "@/types";
import { carritoService } from "@/features/carrito/services/carrito.service";
import { useProductos } from "@/features/productos/hooks/useProductos";
import { isAxiosError } from "axios";

import { useAuth } from "@/features/auth/context/AuthContext";

export function useCarrito() {
    const { isAuthenticated } = useAuth();
    const [detallesCarrito, setDetallesCarrito] = useState<Detalle_Carrito[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const {
        productos,
        paginationMeta,
        loading: productosLoading,
        fetchProductos,
    } = useProductos();

    const loadCarrito = useCallback(async () => {
        if (!isAuthenticated) {
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            setError(null);
            const carritoData = await carritoService.getCarrito();
            setDetallesCarrito(carritoData.detalles || []);
        } catch (err) {
            if (isAxiosError(err) && err.response) {
                const apiError = err.response.data as ErrorResponse;
                const errorMessage = Array.isArray(apiError.message) ? apiError.message.join(', ') : apiError.message;
                setError(errorMessage || 'Error al cargar el carrito');
            } else if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
            console.error('Error loading cart:', err);
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        loadCarrito();
    }, [loadCarrito]);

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

    const subtotal = useMemo(() => {
        return detallesCarrito.reduce(
            (acc, item) => acc + (item.producto?.precio ?? 0) * item.cantidad,
            0
        );
    }, [detallesCarrito]);

    const tax = useMemo(() => subtotal * 0.0, [subtotal]); // Assuming 0% tax
    const total = useMemo(() => subtotal + tax, [subtotal, tax]);

    const addProductToCart = async (product: Producto, quantity: number = 1) => {
        if (product.stock <= 0) {
            setError(`El producto "${product.nombre}" está agotado.`);
            return;
        }
        const existingItem = detallesCarrito.find(item => item.producto.id === product.id);

        if (existingItem) {
            const newQuantity = existingItem.cantidad + quantity;
            if (newQuantity <= product.stock) {
                await updateQuantity(existingItem.id, newQuantity);
            } else {
                setError(`No hay más stock disponible para "${product.nombre}".`);
            }
        } else {
            try {
                setError(null);
                await carritoService.agregarProducto(product.id, quantity);
                await loadCarrito(); // Recargar para obtener el estado más reciente
            } catch (err) {
                if (isAxiosError(err) && err.response) {
                    const apiError = err.response.data as ErrorResponse;
                    const errorMessage = Array.isArray(apiError.message) ? apiError.message.join(', ') : apiError.message;
                    setError(errorMessage || 'Error al agregar producto al carrito');
                } else if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError('An unknown error occurred');
                }
                console.error('Error adding to cart:', err);
            }
        }
    };

    const updateQuantity = async (detalleId: number, newQuantity: number) => {
        const item = detallesCarrito.find(item => item.id === detalleId);
        if (!item) return;

        if (newQuantity <= 0) {
            await removeFromCart(detalleId);
            return;
        }

        if (newQuantity > item.producto.stock) {
            setError(`La cantidad solicitada para "${item.producto.nombre}" supera el stock disponible (${item.producto.stock}).`);
            newQuantity = item.producto.stock;
        }

        try {
            setError(null);
            // Optimistic UI update
            setDetallesCarrito(prev => prev.map(d => d.id === detalleId ? { ...d, cantidad: newQuantity } : d));
            await carritoService.actualizarCantidad(detalleId, newQuantity);
            // Optional: reload from server to ensure consistency, but optimistic is faster
            // await loadCarrito(); 
        } catch (err) {
            if (isAxiosError(err) && err.response) {
                const apiError = err.response.data as ErrorResponse;
                const errorMessage = Array.isArray(apiError.message) ? apiError.message.join(', ') : apiError.message;
                setError(errorMessage || 'Error al actualizar la cantidad');
            } else if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
            console.error('Error updating quantity:', err);
            await loadCarrito(); // Revert optimistic update on error
        }
    };

    const removeFromCart = async (detalleId: number) => {
        try {
            setError(null);
            // Optimistic UI update
            setDetallesCarrito(prev => prev.filter(item => item.id !== detalleId));
            await carritoService.eliminarProducto(detalleId);
        } catch (err) {
            if (isAxiosError(err) && err.response) {
                const apiError = err.response.data as ErrorResponse;
                const errorMessage = Array.isArray(apiError.message) ? apiError.message.join(', ') : apiError.message;
                setError(errorMessage || 'Error al eliminar producto del carrito');
            } else if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
            console.error('Error removing from cart:', err);
            await loadCarrito(); // Revert optimistic update on error
        }
    };

    const clearCart = async () => {
        try {
            setError(null);
            await carritoService.vaciarCarrito();
            setDetallesCarrito([]);
        } catch (err) {
            if (isAxiosError(err) && err.response) {
                const apiError = err.response.data as ErrorResponse;
                const errorMessage = Array.isArray(apiError.message) ? apiError.message.join(', ') : apiError.message;
                setError(errorMessage || 'Error al vaciar el carrito');
            } else if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
            console.error('Error clearing cart:', err);
        }
    };

    const clearError = () => {
        setError(null);
    }

    const totalItems = useMemo(() => {
        return detallesCarrito.reduce((acc, item) => acc + item.cantidad, 0);
    }, [detallesCarrito]);

    return {
        // State
        detallesCarrito,
        loading,
        error,
        productos,
        productosLoading,
        paginationMeta,
        totalItems,

        // Calculated values
        subtotal,
        tax,
        total,

        // Actions
        addProductToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        searchProducts,
        clearError,
        reloadCarrito: loadCarrito,
    };
}