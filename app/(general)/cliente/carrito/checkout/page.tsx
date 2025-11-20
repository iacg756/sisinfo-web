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

            {/* LAYOUT DE 3 COLUMNAS */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* COLUMNA 1: FORMULARIO (Extremo izquierdo) */}
                <div className="md:col-span-3">
                    <CheckoutForm 
                        formData={formData} 
                        onChange={handleInputChange} 
                    />
                </div>

                {/* COLUMNA 2: MAPA (Centro) */}
                <div className="md:col-span-6">
                    <h3 className="text-xl font-bold mb-4">Seleccionar ubicación</h3>
                    <div className="h-[500px] w-full rounded-xl overflow-hidden border shadow-sm bg-slate-200 flex items-center justify-center">
                        <p className="text-muted-foreground">Mapa temporalmente desactivado para depuración.</p>
                    </div>
                    {/* <div className="h-[500px] w-full rounded-xl overflow-hidden border shadow-sm">
                         <LocationMap onLocationSelect={setLocation} />
                    </div>
                    {location && (
                        <p className="text-sm text-muted-foreground mt-2 text-center">
                            Ubicación seleccionada: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                        </p>
                    )} */}
                </div>

                {/* COLUMNA 3: RESUMEN (Extremo derecho) */}
                <div className="md:col-span-3">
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