"use client";

import React from "react";
// Imports de nuestros componentes nuevos
import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";
import { OrderSummary } from "@/features/checkout/components/OrderSummary";
// Import del mapa que ya teníamos
import { LocationMap } from "@/features/checkout/components/LocationMap";
// Import del Hook nuevo
import { useCheckout } from "@/features/checkout/hooks/useCheckout";

export default function CheckoutPage() {
    const { 
        formData, 
        handleInputChange, 
        location,
        setLocation,
        cartItems,
        subtotal,
        deliveryFee,
        total,
        handleSubmitOrder
    } = useCheckout();

    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-8 text-foreground text-center">Detalles para el envío</h1>

            {/* LAYOUT DE 3 COLUMNAS CON 'fr' UNIT */}
            <div className="grid grid-cols-1 md:grid-cols-[350px_1fr_350px] gap-8">
                
                {/* COLUMNA 1: FORMULARIO (Ancho fijo) */}
                <div>
                    <CheckoutForm 
                        formData={formData} 
                        onChange={handleInputChange} 
                    />
                </div>

                {/* COLUMNA 2: MAPA (Ancho flexible) */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Seleccionar ubicación</h3>
                    <div className="h-[500px] w-full rounded-xl overflow-hidden border shadow-sm">
                         {/* Reutilizamos tu mapa existente */}
                         <LocationMap onLocationSelect={setLocation} />
                    </div>
                    {location && (
                        <p className="text-sm text-muted-foreground mt-2 text-center">
                            Ubicación seleccionada: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                        </p>
                    )}
                </div>

                {/* COLUMNA 3: RESUMEN (Ancho fijo) */}
                <div>
                    <OrderSummary 
                        items={cartItems}
                        subtotal={subtotal}
                        deliveryFee={deliveryFee}
                        total={total}
                        onPlaceOrder={handleSubmitOrder}
                    />
                </div>

            </div>
        </div>
    );
}