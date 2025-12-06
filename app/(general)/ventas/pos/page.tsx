"use client";

import React, {useCallback} from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {usePos} from '@/features/ventas-pos/hooks/usePos';
import {PosProductSearch} from '@/features/ventas-pos/components/PosProductSearch';
import {PosCartTable} from '@/features/ventas-pos/components/PosCartTable';
import {PosSummary} from '@/features/ventas-pos/components/PosSummary';
import {PosStatusAlerts} from '@/features/ventas-pos/components/PosStatusAlerts';


export default function PosPage() {
    const {
        cart,
        receivedAmount,
        isSubmitting,
        error,
        lastSale,
        productos,
        productosLoading,
        paginationMeta,
        subtotal,
        total,
        change,
        setReceivedAmount,
        addProductToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        completeSale,
        searchProducts,
    } = usePos();

    const handleCompleteSale = useCallback(async () => {
        try {
            await completeSale();
            clearCart()
        } catch {
            // Error is handled and displayed by the hook/alert component
        }
    }, [completeSale, clearCart]);

    const renderMainContent = () => (
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Punto de Venta</CardTitle>
                    <div className="mt-4">
                        <PosProductSearch
                            searchProducts={searchProducts}
                            addProductToCart={addProductToCart}
                            productos={productos}
                            loading={productosLoading}
                            paginationMeta={paginationMeta}
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <PosCartTable
                        cart={cart}
                        updateQuantity={updateQuantity}
                        removeFromCart={removeFromCart}
                    />
                </CardContent>
            </Card>
        </div>
    );
    const renderSidebar = () => (
        <div className="lg:col-span-1 sticky top-20 space-y-4">
            <PosStatusAlerts error={error} lastSale={lastSale}/>
            <PosSummary
                subtotal={subtotal}
                total={total}
                change={change}
                receivedAmount={receivedAmount}
                setReceivedAmount={setReceivedAmount}
                cartLength={cart.length}
                isSubmitting={isSubmitting}
                onCompleteSale={handleCompleteSale}
                onCancelSale={clearCart}
            />
            <Link href="/ventas/pos/historial" passHref>
                <Button variant="outline" className="w-full">
                    Historial de Ventas
                </Button>
            </Link>
        </div>
    );

    return (
        <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {renderMainContent()}
            {renderSidebar()}
        </div>
    );
}