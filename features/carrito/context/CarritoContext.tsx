"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { Detalle_Carrito, ErrorResponse, Producto } from "@/types";
import { carritoService } from "@/features/carrito/services/carrito.service";
import { useAuth } from "@/features/auth/context/AuthContext";
import { isAxiosError } from "axios";

interface CarritoContextType {
    detallesCarrito: Detalle_Carrito[];
    loading: boolean;
    error: string | null;
    totalItems: number;
    subtotal: number;
    tax: number;
    total: number;
    addProductToCart: (product: Producto, quantity?: number) => Promise<void>;
    updateQuantity: (detalleId: number, newQuantity: number) => Promise<void>;
    removeFromCart: (detalleId: number) => Promise<void>;
    clearCart: () => Promise<void>;
    reloadCarrito: () => Promise<void>;
    clearError: () => void;
}

const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

export function CarritoProvider({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuth();
    const [detallesCarrito, setDetallesCarrito] = useState<Detalle_Carrito[]>([]);
    const [loading, setLoading] = useState(false); // Start false, load on auth
    const [error, setError] = useState<string | null>(null);

    const loadCarrito = useCallback(async () => {
        if (!isAuthenticated) {
            setDetallesCarrito([]);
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
            }
            console.error('Error loading cart:', err);
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated]);

    // Load cart when auth changes
    useEffect(() => {
        if (isAuthenticated) {
            loadCarrito();
        } else {
            setDetallesCarrito([]);
        }
    }, [isAuthenticated, loadCarrito]);

    const addProductToCart = useCallback(async (product: Producto, quantity: number = 1) => {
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
                await loadCarrito();
            } catch (err) {
                handleError(err, 'Error al agregar producto al carrito');
            }
        }
    }, [detallesCarrito, loadCarrito]); // updateQuantity is defined below, need to be careful with deps or hoisting

    const updateQuantity = useCallback(async (detalleId: number, newQuantity: number) => {
        // We need current state of item. 
        // Since we are in a callback, we should use functional updates or dependency on details.
        // But we need the item logic.
        // Let's find item from the state in the closure or use a ref? 
        // Better to depend on detallesCarrito.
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
            // Optimistic
            setDetallesCarrito(prev => prev.map(d => d.id === detalleId ? { ...d, cantidad: newQuantity } : d));
            await carritoService.actualizarCantidad(detalleId, newQuantity);
        } catch (err) {
            handleError(err, 'Error al actualizar la cantidad');
            await loadCarrito(); // Revert
        }
    }, [detallesCarrito, loadCarrito]); // removeFromCart defined below

    const removeFromCart = useCallback(async (detalleId: number) => {
        try {
            setError(null);
            setDetallesCarrito(prev => prev.filter(item => item.id !== detalleId));
            await carritoService.eliminarProducto(detalleId);
        } catch (err) {
            handleError(err, 'Error al eliminar producto del carrito');
            await loadCarrito();
        }
    }, [loadCarrito]);

    const clearCart = useCallback(async () => {
        try {
            setError(null);
            await carritoService.vaciarCarrito();
            setDetallesCarrito([]);
        } catch (err) {
            handleError(err, 'Error al vaciar el carrito');
        }
    }, []);

    const clearError = useCallback(() => setError(null), []);

    const handleError = (err: any, defaultMsg: string) => {
        if (isAxiosError(err) && err.response) {
            const apiError = err.response.data as ErrorResponse;
            const errorMessage = Array.isArray(apiError.message) ? apiError.message.join(', ') : apiError.message;
            setError(errorMessage || defaultMsg);
        } else if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unknown error occurred');
        }
        console.error(defaultMsg, err);
    };

    // Derived state
    const totalItems = useMemo(() => detallesCarrito.reduce((acc, item) => acc + item.cantidad, 0), [detallesCarrito]);
    const subtotal = useMemo(() => detallesCarrito.reduce((acc, item) => acc + (item.producto?.precio ?? 0) * item.cantidad, 0), [detallesCarrito]);
    const tax = 0;
    const total = subtotal + tax;

    // Fix circular dependency in callbacks:
    // addProductToCart calls updateQuantity
    // updateQuantity calls removeFromCart
    // We can use a ref or just rely on the fact that functions are stable if we structure carefully.
    // Actually, simply including them in deps array works if they are memoized.
    // But updateQuantity depends on detallesCarrito.
    // This causes frequent recreation of functions.
    // Ideally, we use functional state updates where possible, but we need to read item.stock.
    // For now, standard dependency array is fine, performance impact is negligible for cart size.

    return (
        <CarritoContext.Provider value={{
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
            reloadCarrito: loadCarrito,
            clearError
        }}>
            {children}
        </CarritoContext.Provider>
    );
}

export function useCarritoContext() {
    const context = useContext(CarritoContext);
    if (context === undefined) {
        throw new Error("useCarritoContext must be used within a CarritoProvider");
    }
    return context;
}
