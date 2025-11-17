"use client";

import React from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface PosSummaryProps {
    subtotal: number;
    total: number;
    change: number;
    receivedAmount: number | string;
    setReceivedAmount: (value: number | string) => void;
    cartLength: number;
    isSubmitting: boolean;
    onCompleteSale: () => void;
    onCancelSale: () => void;
}

export function PosSummary({
    subtotal,
    total,
    change,
    receivedAmount,
    setReceivedAmount,
    cartLength,
    isSubmitting,
    onCompleteSale,
    onCancelSale,
}: PosSummaryProps) {
    const isSaleCompletable = cartLength > 0 && !isSubmitting;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Resumen de la Venta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>Bs. {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-4">
                    <span>Total</span>
                    <span>Bs. {total.toFixed(2)}</span>
                </div>
                <div className="space-y-2 pt-4">
                    <label htmlFor="received-amount" className="text-sm font-medium">Monto Recibido</label>
                    <Input
                        id="received-amount"
                        type="number"
                        placeholder="0.00"
                        value={receivedAmount}
                        onChange={(e) => setReceivedAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
                        min="0"
                        disabled={!isSaleCompletable}
                        className="text-right text-lg h-12"
                    />
                </div>
                <div className={`flex justify-between font-bold text-xl ${change >= 0 ? 'text-primary' : 'text-destructive'}`}>
                    <span>{change >= 0 ? "Cambio" : "Faltante"}</span>
                    <span>Bs. {Math.abs(change).toFixed(2)}</span>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                <Button
                    className="w-full h-12 text-lg"
                    onClick={onCompleteSale}
                    disabled={!isSaleCompletable}
                >
                    {isSubmitting ? "Procesando..." : "Completar Venta"}
                </Button>
                <Button
                    variant="outline"
                    className="w-full"
                    onClick={onCancelSale}
                    disabled={isSubmitting}
                >
                    Cancelar Venta
                </Button>
            </CardFooter>
        </Card>
    );
}
