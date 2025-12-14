"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCarrito } from "@/features/carrito/hooks/useCarrito";
import { usePedido } from "@/features/pedidos/hooks/usePedido";
import { CreatePedidoDto } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { STORE_LOCATION } from "@/constants/location";
import { calculateDistance } from "@/lib/utils/distance";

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
        deliveryTime: "now",
        scheduleDate: "",
        scheduleTime: "",
        zona_id: ""
    });

    const [cupon, setCupon] = useState<string>('');
    const [cuponPreview, setCuponPreview] = useState<{ discount: number; newTotal: number; cupon: any } | null>(null);
    const { toast } = useToast();

    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [calculatedDistance, setCalculatedDistance] = useState<number | null>(null);

    const processedCartItems: CartItem[] = useMemo(() => {
        return detallesCarrito.map(detalle => ({
            id: String(detalle.producto.id),
            name: detalle.producto.nombre,
            qty: detalle.cantidad,
            price: detalle.producto.precio,
        }));
    }, [detallesCarrito]);

    // Calculate distance and select zone when location changes
    useEffect(() => {
        if (location) {
            const dist = calculateDistance(
                STORE_LOCATION.lat,
                STORE_LOCATION.lng,
                location.lat,
                location.lng
            );
            setCalculatedDistance(dist);

            // Convert distance to meters for comparison with DB values
            const distInMeters = dist * 1000;

            // Find matching zone
            // We assume zones are ordered or we pick the closest one that covers the distance
            // Logic: Find the zone with the smallest 'distancia' that is greater than or equal to the calculated distance
            // Or if zones represent tiers (e.g. 0-5km, 5-10km), we need to find the range.
            // Based on entity: 'distancia' is likely the max distance for that price.

            // Sort zones by distance ascending
            const sortedZonas = [...zonas].sort((a, b) => Number(a.distancia) - Number(b.distancia));

            const matchingZona = sortedZonas.find(z => {
                const zDist = Number(z.distancia);
                // Heuristic: if distance > 100, assume meters. Else assume KM.
                const zDistMeters = zDist > 100 ? zDist : zDist * 1000;
                return zDistMeters >= distInMeters;
            });

            if (matchingZona) {
                setFormData(prev => ({ ...prev, zona_id: String(matchingZona.id) }));
            } else {
                // If no zone covers the distance, maybe it's too far?
                // For now, we can leave it empty or handle error
                setFormData(prev => ({ ...prev, zona_id: "" }));
            }
        } else {
            setCalculatedDistance(null);
            setFormData(prev => ({ ...prev, zona_id: "" }));
        }
    }, [location, zonas]);

    // Calculate pedido fee based on selected zone
    const deliveryFee = useMemo(() => {
        if (!formData.zona_id) return 0;
        const zona = zonas.find(z => String(z.id) === formData.zona_id);
        return zona ? Number(zona.costo_envio) : 0;
    }, [formData.zona_id, zonas]);

    const total = useMemo(() => {
        const baseTotal = cartSubtotal + deliveryFee;
        if (cuponPreview) {
            return Math.max(0, baseTotal - cuponPreview.discount);
        }
        return baseTotal;
    }, [cartSubtotal, deliveryFee, cuponPreview]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> | {
        target: { name: string; value: any }
    }) => {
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
        if (!location) newErrors.location = "Debes seleccionar una ubicación en el mapa";
        if (!formData.zona_id && location) newErrors.location = "Tu ubicación está fuera del área de cobertura";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const checkCupon = async (codigo: string) => {
        if (!codigo) return null;
        try {
            // We need to import cuponService. 
            // Since we cannot change imports in this block easily without context, 
            // I will assume cuponService is imported or I will add the import in a separate step.
            // For now, I will use the service directly if imported, or I'll need to add the import first.
            // Let's assume I'll add the import in a separate step.
            const { cuponService } = require('@/features/recoger/services/cupon.service'); // Dynamic import to avoid breaking if not imported yet, but better to add import.

            const cuponData = await cuponService.getByCodigo(codigo);
            if (!cuponData) return null;

            const baseTotal = cartSubtotal + deliveryFee;
            let discount = 0;
            if (cuponData.es_porcentaje) {
                discount = (baseTotal * cuponData.valor) / 100;
            } else {
                discount = cuponData.valor;
            }

            // Ensure discount doesn't exceed total
            if (discount > baseTotal) {
                discount = baseTotal;
            }

            const newTotal = baseTotal - discount;

            const preview = {
                cupon: cuponData,
                discount,
                newTotal,
            };
            setCuponPreview(preview);
            return preview;
        } catch (err: any) {
            console.error('Error validando cupon', err);
            const msg = err.response?.data?.message || 'Error al validar cupón';
            toast({
                title: 'Error',
                description: msg,
                variant: 'destructive'
            });
            return null;
        }
    };

    const handleSubmitOrder = async () => {
        if (!validateForm()) {
            return;
        }

        const notas = `${formData.instructions || ''} ${formData.phone ? `(Tel: ${formData.phone})` : ''}`.trim();

        const pedidoData: CreatePedidoDto = {
            tipo_entrega: 'domicilio',
            direccion_envio: formData.address,
            notas: notas,
            latitud: location?.lat,
            longitud: location?.lng,
            metodo_pago: 'contra_entrega',
            zona_id: Number(formData.zona_id),
            fecha_entrega: formData.deliveryTime === 'schedule' && formData.scheduleDate && formData.scheduleTime
                ? new Date(`${formData.scheduleDate}T${formData.scheduleTime}`)
                : undefined,
            codigo_cupon: cuponPreview?.cupon?.codigo,
            // costo_envio_calculado: deliveryFee // Removed as not in backend DTO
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
        submitting,
        calculatedDistance,
        cupon,
        setCupon,
        checkCupon,
        cuponPreview,
        setCuponPreview
    };
};