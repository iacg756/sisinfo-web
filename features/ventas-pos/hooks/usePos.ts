"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { Producto, SortOrder, Venta_POS } from "@/types";
import { useProductos } from "@/features/productos/hooks/useProductos";
import { useVentaPos } from "@/features/ventas-pos/hooks/useVentaPos";
import { CreateVentaPosDto } from "@/types/create-venta-pos.dto.type";
import { useAuth } from "@/features/auth/hooks/useAuth";

export interface CartItem {
    producto: Producto;
    cantidad: number;
    precioUnitarioCongelado: number;
}

export function usePos() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [receivedAmount, setReceivedAmount] = useState<number | string>('');
    const [lastSale, setLastSale] = useState<Venta_POS | null>(null);
    const { user } = useAuth();

    const {
        createVentaPos,
        loading: isSubmitting,
        error: saleError,
        clearError: clearSaleError,
    } = useVentaPos();

    const {
        productos,
        paginationMeta,
        loading: productosLoading,
        fetchProductos,
    } = useProductos();

    useEffect(() => {
        if (saleError) {
            setError(saleError);
        }
    }, [saleError]);

    const [error, setError] = useState<string | null>(null);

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
        return cart.reduce(
            (acc, item) => acc + item.precioUnitarioCongelado * item.cantidad,
            0
        );
    }, [cart]);

    const tax = useMemo(() => subtotal * 0.0, [subtotal]); // Assuming 0% tax
    const total = useMemo(() => subtotal + tax, [subtotal, tax]);

    const change = useMemo(() => {
        const received = typeof receivedAmount === 'number' ? receivedAmount : parseFloat(String(receivedAmount));
        if (isNaN(received) || received <= 0) {
            return total > 0 ? -total : 0;
        }
        return received - total;
    }, [receivedAmount, total]);

    const addProductToCart = (product: Producto) => {
        if (product.stock <= 0) {
            setError(`El producto "${product.nombre}" está agotado.`);
            return;
        }
        const existingItem = cart.find(item => item.producto.id === product.id);

        if (existingItem) {
            if (existingItem.cantidad < product.stock) {
                updateQuantity(product.id, existingItem.cantidad + 1);
            } else {
                setError(`No hay más stock disponible para "${product.nombre}".`);
            }
        } else {
            setCart(prevCart => [
                ...prevCart,
                {
                    producto: product,
                    cantidad: 1,
                    precioUnitarioCongelado: product.precio,
                },
            ]);
        }
    };

    const updateQuantity = (productId: number, newQuantity: number) => {
        const item = cart.find(item => item.producto.id === productId);
        if (!item) return;

        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }

        if (newQuantity > item.producto.stock) {
            setError(`La cantidad solicitada para "${item.producto.nombre}" supera el stock disponible (${item.producto.stock}).`);
            setCart(cart.map(cartItem =>
                cartItem.producto.id === productId
                    ? { ...cartItem, cantidad: item.producto.stock }
                    : cartItem
            ));
            return;
        }

        setCart(cart.map(cartItem =>
            cartItem.producto.id === productId
                ? { ...cartItem, cantidad: newQuantity }
                : cartItem
        ));
    };

    const removeFromCart = (productId: number) => {
        setCart(cart.filter(item => item.producto.id !== productId));
    };

    const clearCart = () => {
        setCart([]);
        setReceivedAmount('');
        setError(null);
        clearSaleError();
        setLastSale(null);
    };

    const completeSale = async () => {
        if (cart.length === 0) {
            setError("El carrito está vacío.");
            return;
        }

        const received = typeof receivedAmount === 'number' ? receivedAmount : parseFloat(String(receivedAmount));
        if (isNaN(received) || received < total) {
            setError("El monto recibido es insuficiente.");
            throw "Insufficient amount received";
            return;
        }

        setError(null);

        if (!user) {
            setError("No hay usuario autenticado.");
            return;
        }

        const ventaDto: CreateVentaPosDto = {
            vendedor_id: user.id,
            detalles: cart.map(item => ({
                producto_id: item.producto.id,
                cantidad: item.cantidad,
            })),
        };

        try {
            await createVentaPos(ventaDto);
            clearCart();
        } catch {
            // Error is handled by the useVentaPos hook and set in the saleError state
        }
    };

    const clearError = () => {
        setError(null);
        clearSaleError();
    }

    return {
        // State
        cart,
        receivedAmount,
        isSubmitting,
        error,
        lastSale,
        productos,
        productosLoading,
        paginationMeta,

        // Calculated values
        subtotal,
        tax,
        total,
        change,

        // Actions
        setReceivedAmount,
        addProductToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        completeSale,
        searchProducts,
        clearError,
    };
}
