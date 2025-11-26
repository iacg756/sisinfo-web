"use client";

import React from "react";
import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";
import { OrderSummary } from "@/features/pedidos/components/OrderSummary";
import { LocationMap } from "@/features/checkout/components/LocationMap";
import { useCheckout } from "@/features/checkout/hooks/useCheckout";
import { Loader2 } from "lucide-react";
import { CuponInput } from "@/features/recoger/components/CuponInput";
import { CuponPreview } from "@/features/recoger/components/CuponPreview";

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
        handleSubmitOrder,
        zonas,
        errors,
        submitting,
        calculatedDistance,
        cupon,
        setCupon,
        checkCupon,
        cuponPreview
    } = useCheckout();

    return (
        <div className="min-h-screen w-full p-4 md:p-8">
            <h1 className="text-2xl font-semibold mb-6">Pedido a Domicilio</h1>

            <div className="mx-auto">
                {/* LAYOUT DE 3 COLUMNAS */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* COLUMNA 1: FORMULARIO (Extremo izquierdo) */}
                    <div className="lg:col-span-4 space-y-6">
                        <CheckoutForm
                            formData={formData}
                            onChange={handleInputChange}
                            zonas={zonas}
                            errors={errors}
                            calculatedDistance={calculatedDistance}
                            deliveryFee={deliveryFee}
                        />
                    </div>

                    {/* COLUMNA 2: MAPA (Centro) */}
                    <div className="lg:col-span-5 space-y-4">
                        <div className="bg-card rounded-xl border shadow-sm p-1 overflow-hidden">
                            <div className="p-4 pb-2">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                                    Ubicación Exacta
                                </h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Mueve el pin para indicar dónde entregaremos tu pedido.
                                </p>
                            </div>
                            <div className="h-[500px] w-full rounded-lg overflow-hidden relative">
                                <LocationMap onLocationSelect={setLocation} />
                                {!location && (
                                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center pointer-events-none">
                                        <div className="bg-background/90 p-4 rounded-lg shadow-lg text-center backdrop-blur-sm">
                                            <p className="font-medium">Selecciona tu ubicación en el mapa</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            {location && (
                                <div className="p-3 bg-accent/20 text-center border-t">
                                    <p className="text-xs text-muted-foreground font-mono">
                                        Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                                    </p>
                                </div>
                            )}
                            {errors.location && (
                                <div className="p-3 bg-red-50 text-red-600 text-sm font-medium text-center border-t border-red-100">
                                    {errors.location}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* COLUMNA 3: RESUMEN (Extremo derecho) */}
                    <div className="lg:col-span-3">
                        <div className="sticky top-8">
                            <OrderSummary
                                items={cartItems}
                                subtotal={subtotal}
                                deliveryFee={deliveryFee}
                                total={total}
                                onPlaceOrder={handleSubmitOrder}
                                discount={cuponPreview?.discount}
                                couponCode={cuponPreview?.cupon?.codigo}
                            />

                            <div className="mt-4 space-y-4">
                                <CuponInput
                                    value={cupon}
                                    onChange={setCupon}
                                    onValidate={async (code) => {
                                        if (!checkCupon) return;
                                        await checkCupon(code);
                                    }}
                                />
                                <CuponPreview preview={cuponPreview} />
                            </div>

                            {submitting && (
                                <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px] flex items-center justify-center rounded-xl z-10">
                                    <div className="bg-background shadow-lg rounded-full p-4 flex items-center gap-3 border">
                                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                                        <span className="font-medium">Procesando...</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}