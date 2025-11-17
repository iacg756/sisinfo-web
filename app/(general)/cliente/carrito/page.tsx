"use client";

import React from 'react';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {useCarrito} from "@/features/carrito/hooks/useCarrito";
import {CarritoProductSearch} from "@/features/carrito/components/CarritoProductSearch";
import {CarritoCartTable} from "@/features/carrito/components/CarritoCartTable";
import {CarritoSummary} from "@/features/carrito/components/CarritoSummary";
import {CarritoStatusAlerts} from "@/features/carrito/components/CarritoStatusAlerts";
import {Button} from "@/components/ui/button";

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

    const handleCompleteSale = () => {
        // TODO: Implement checkout process
        alert("Función 'Proceder al Pago' no implementada. Total: $" + total.toFixed(2));
    };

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
                    {paginationMeta && paginationMeta.currentPage < paginationMeta.totalPages && (
                        <div className="flex justify-center mt-4">
                            <Button
                                onClick={() => searchProducts("", paginationMeta.currentPage + 1, true)}
                                disabled={productosLoading}
                                variant="secondary"
                            >
                                {productosLoading ? "Cargando..." : "Cargar más productos"}
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );

    const renderSidebar = () => (
        <div className="lg:col-span-1 sticky top-20">
            <CarritoStatusAlerts error={error}/>
            <CarritoSummary
                subtotal={subtotal}
                tax={tax}
                total={total}
                cartLength={detallesCarrito.length}
                isSubmitting={false} // Replace with actual submitting state if/when checkout is implemented
                onCompleteSale={handleCompleteSale}
                onCancelSale={clearCart}
            />
        </div>
    );

    return (
        <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {renderMainContent()}
            {renderSidebar()}
        </div>
    );
}
