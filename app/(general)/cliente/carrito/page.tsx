
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCarrito } from "@/features/carrito/hooks/useCarrito";
import { CarritoProductSearch } from "@/features/carrito/components/CarritoProductSearch";
import { CarritoCartTable } from "@/features/carrito/components/CarritoCartTable";
import { CarritoSummary } from "@/features/carrito/components/CarritoSummary";
import { CarritoStatusAlerts } from "@/features/carrito/components/CarritoStatusAlerts";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";


export default function CarritoPage() {
    const {
        detallesCarrito,
        loading,
        error,
        productos,
        productosLoading,
        paginationMeta,
        subtotal,
        tax,
        total,
        addProductToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        searchProducts,
    } = useCarrito();

    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = React.useState(false);
    const router = useRouter();

    const handleCompleteSale = () => {
        setIsCheckoutModalOpen(true);
    };

    const checkDeliveryAvailability = () => {
        const now = new Date();
        const hour = now.getHours();
        // Mock hours: 7 AM (07:00) to 9 PM (21:00)
        return hour >= 7 && hour < 21;
    };

    const isDeliveryAvailable = checkDeliveryAvailability();

    const renderMainContent = () => (
        <div className="lg:col-span-2 flex flex-col gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Tus Productos</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <p>Cargando carrito...</p>
                    ) : (
                        <CarritoCartTable
                            cart={detallesCarrito}
                            updateQuantity={updateQuantity}
                            removeFromCart={removeFromCart}
                        />
                    )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Buscar Más Productos</CardTitle>
                </CardHeader>
                <CardContent>
                    <CarritoProductSearch
                        searchProducts={searchProducts}
                        addProductToCart={addProductToCart}
                        productos={productos}
                        loading={productosLoading}
                        paginationMeta={paginationMeta}
                    />
                </CardContent>
            </Card>
        </div>
    );

    const renderSidebar = () => (
        <div className="lg:col-span-1 sticky top-20">
            <CarritoStatusAlerts error={error} />
            <CarritoSummary
                subtotal={subtotal}
                tax={tax}
                total={total}
                cartLength={detallesCarrito.length}
                isSubmitting={false}
                onCompleteSale={handleCompleteSale}
                onCancelSale={clearCart}
            />
        </div>
    );

    return (
        <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {renderMainContent()}
            {renderSidebar()}

            <Dialog open={isCheckoutModalOpen} onOpenChange={setIsCheckoutModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Elija su método de entrega</DialogTitle>
                        <DialogDescription>
                            Seleccione cómo desea recibir su pedido.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-4 py-4">
                        <Button
                            className="w-full"
                            disabled={!isDeliveryAvailable && false}
                            onClick={() => router.push('/cliente/delivery')}
                        >
                            Delivery a Domicilio
                            {!isDeliveryAvailable && " (Fuera de horario 07:00 - 21:00)"}
                        </Button>
                        <Button
                            className="w-full"
                            variant="outline"
                            onClick={() => router.push('/cliente/recoger')}
                        >
                            Recojo en Tienda
                        </Button>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsCheckoutModalOpen(false)}>
                            Cancelar
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
