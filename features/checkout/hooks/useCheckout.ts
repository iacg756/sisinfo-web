"use client";

import { useState, useMemo } from "react";
import { useCarrito } from "@/features/carrito/hooks/useCarrito";

// Aligning CartItem with Detalle_Carrito for OrderSummary compatibility
export interface CartItem {
    id: string;
    name: string;
    qty: number;
    price: number;
}

export const useCheckout = () => {
    // Integrate useCarrito hook
    const { detallesCarrito, subtotal: cartSubtotal } = useCarrito();

    // Transform detallesCarrito to CartItem[] for OrderSummary compatibility
    const processedCartItems: CartItem[] = useMemo(() => {
        return detallesCarrito.map(detalle => ({
            id: String(detalle.producto.id), // Assuming product id is suitable for unique key
            name: detalle.producto.nombre,
            qty: detalle.cantidad,
            price: detalle.producto.precio,
        }));
    }, [detallesCarrito]);

    // 1. Estado del Formulario
    const [formData, setFormData] = useState({
        address: "",
        instructions: "",
        phone: "",
        paymentMethod: "cash", // 'cash' | 'qr'
        changeAmount: "",
        invoiceNit: "",
        deliveryTime: "now", // 'now' | 'schedule'
        scheduleDate: "",
        scheduleTime: ""
    });

    // 2. Estado del Mapa
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

    // Cálculos
    // Use subtotal from useCarrito, without adding deliveryFee
    const deliveryFee = 0; // Se ha eliminado el costo de envío por ahora
    const total = cartSubtotal; // El total es solo el subtotal del carrito por ahora

    // Handlers
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmitOrder = () => {
        if (!location) {
            alert("Por favor selecciona una ubicación en el mapa");
            return;
        }
        if (!formData.address || !formData.phone) {
            alert("Por favor completa la dirección escrita y el teléfono");
            return;
        }

        console.log("ORDEN ENVIADA:", {
            ...formData,
            location,
            items: processedCartItems, // Use real cart items
            subtotal: cartSubtotal,
            deliveryFee,
            total
        });
        alert("¡Pedido realizado con éxito!");
    };

    return {
        formData,
        handleInputChange,
        location,
        setLocation,
        cartItems: processedCartItems, // Provide processed cart items
        subtotal: cartSubtotal, // Provide subtotal from useCarrito
        deliveryFee,
        total,
        handleSubmitOrder
    };
};