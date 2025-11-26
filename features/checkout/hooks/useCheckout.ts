"use client";

import { useState, useMemo } from "react";
import { useCarrito } from "@/features/carrito/hooks/useCarrito";
import { usePedido } from "@/hooks/usePedido";
import { CreatePedidoDto } from "@/types";

export interface CartItem {
    id: string;
    name: string;
    qty: number;
    price: number;
}

export const useCheckout = () => {
    const { detallesCarrito, subtotal: cartSubtotal } = useCarrito();
    const { createPedido, loading: submitting, error: submitError, zonas } = usePedido();

    const [formData, setFormData] = useState({
        address: "",
        instructions: "",
        phone: "",
        paymentMethod: "efectivo",
        changeAmount: "",
        invoiceNit: "",
        deliveryTime: "now",
        scheduleDate: "",
        scheduleTime: "",
        zona_id: ""
    });

    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const processedCartItems: CartItem[] = useMemo(() => {
        return detallesCarrito.map(detalle => ({
            id: String(detalle.producto.id),
            name: detalle.producto.nombre,
            qty: detalle.cantidad,
            price: detalle.producto.precio,
        }));
    }, [detallesCarrito]);

    // Calculate delivery fee based on selected zone
    const deliveryFee = useMemo(() => {
        if (!formData.zona_id) return 0;
        const zona = zonas.find(z => String(z.id) === formData.zona_id);
        return zona ? Number(zona.costo_envio) : 0;
    }, [formData.zona_id, zonas]);

    const total = cartSubtotal + deliveryFee;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> | { target: { name: string; value: any } }) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.address) newErrors.address = "La dirección es requerida";
        if (!formData.phone) newErrors.phone = "El teléfono es requerido";
        if (!formData.zona_id) newErrors.zona_id = "Debes seleccionar una zona de entrega";
        if (!location) newErrors.location = "Debes seleccionar una ubicación en el mapa";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmitOrder = async () => {
        if (!validateForm()) {
            return;
        }

        const pedidoData: CreatePedidoDto = {
            tipo_entrega: 'domicilio',
            direccion_envio: `${formData.address} (Ref: ${formData.instructions || 'Sin referencia'}) - Ubicación: ${location?.lat}, ${location?.lng}`,
            metodo_pago: formData.paymentMethod,
            zona_id: Number(formData.zona_id),
            fecha_entrega_programada: formData.deliveryTime === 'schedule' && formData.scheduleDate && formData.scheduleTime
                ? new Date(`${formData.scheduleDate}T${formData.scheduleTime}`)
                : undefined,
            // Add other fields if necessary, e.g. nit/razon social if the API supports it
        };

        await createPedido(pedidoData);
    };

    return {
        formData,
        handleInputChange,
        location,
        setLocation,
        cartItems: processedCartItems,
        subtotal: cartSubtotal,
        deliveryFee,
        total,
        handleSubmitOrder,
        zonas,
        errors,
        submitting
    };
};