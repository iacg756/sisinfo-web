"use client";

import { useState } from "react";

// Simulamos tipos de datos
export interface CartItem {
    id: string;
    name: string;
    qty: number;
    price: number;
}

export const useCheckout = () => {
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

    // 3. Datos del Carrito (MOCK - Esto debería venir de tu Context de Carrito real)
    const cartItems: CartItem[] = [
        { id: '1', name: 'Pasta dental', qty: 1, price: 15 },
        { id: '2', name: 'Fideos', qty: 2, price: 12 },
        { id: '3', name: 'Coca cola', qty: 1, price: 12 },
        { id: '4', name: 'Galletas', qty: 2, price: 8 },
    ];

    // Cálculos
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const deliveryFee = 10; // Costo fijo de ejemplo
    const total = subtotal + deliveryFee;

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
            items: cartItems,
            total
        });
        alert("¡Pedido realizado con éxito!");
    };

    return {
        formData,
        handleInputChange,
        location,
        setLocation,
        cartItems,
        subtotal,
        deliveryFee,
        total,
        handleSubmitOrder
    };
};