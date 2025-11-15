"use client";

import React, {useEffect} from 'react';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Alert, AlertDescription, AlertTitle} from '@/components/ui/alert';
import {AlertCircle, CheckCircle2} from 'lucide-react';

import {usePos} from '@/features/ventas-pos/hooks/usePos';
import {PosProductSearch} from '@/features/ventas-pos/components/PosProductSearch';
import {PosCartTable} from '@/features/ventas-pos/components/PosCartTable';
import {PosSummary} from '@/features/ventas-pos/components/PosSummary';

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
        clearError,
    } = usePos();

    // Clear error/success messages on cart interaction
    useEffect(() => {
        if (cart.length > 0) {
            clearError();
        }
    }, [cart, clearError]);

    const handleCompleteSale = async () => {
        try {
            await completeSale();
            // Success is handled by the `lastSale` state
        } catch (e) {
            // Error is handled by the `error` state
        }
    };

    return (
        <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left Column: Cart and Product Search */}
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

            {/* Right Column: Summary and Payment */}
            <div className="lg:col-span-1 sticky top-20">
                {error && (
                    <Alert variant="destructive" className="mb-4">
                        <AlertCircle className="h-4 w-4"/>
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
                {lastSale && (
                    <Alert variant="default" className="mb-4 bg-green-100 dark:bg-green-900">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400"/>
                        <AlertTitle className="text-green-800 dark:text-green-200">Venta Completada</AlertTitle>
                        <AlertDescription className="text-green-700 dark:text-green-300">
                            La venta #{lastSale.id} se ha registrado correctamente.
                        </AlertDescription>
                    </Alert>
                )}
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
            </div>
        </div>
    );
}