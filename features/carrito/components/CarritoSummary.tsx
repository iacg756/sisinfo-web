"use client";

import React from 'react';
import {Card, CardContent, CardHeader, CardTitle, CardFooter} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {Separator} from '@/components/ui/separator';

interface CarritoSummaryProps {
    subtotal: number;
    tax: number;
    total: number;
    cartLength: number;
    isSubmitting: boolean;
    onCompleteSale: () => void;
    onCancelSale: () => void;
}

export function CarritoSummary({
                                   subtotal,
                                   tax,
                                   total,
                                   cartLength,
                                   isSubmitting,
                                   onCompleteSale,
                                   onCancelSale,
                               }: CarritoSummaryProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Resumen de Compra</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono">Bs. {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span>Descuento</span>
                    <span className="font-mono">Bs. {tax.toFixed(2)}</span>
                </div>
                <Separator/>
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="font-mono">Bs. {total.toFixed(2)}</span>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                <Button
                    className="w-full"
                    onClick={onCompleteSale}
                    disabled={cartLength === 0 || isSubmitting}
                >
                    {isSubmitting ? 'Procesando...' : 'Proceder con la Compra'}
                </Button>
                <Button
                    className="w-full"
                    variant="outline"
                    onClick={onCancelSale}
                    disabled={cartLength === 0 || isSubmitting}
                >
                    Vaciar Carrito
                </Button>
            </CardFooter>
        </Card>
    );
}
