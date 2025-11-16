"use client";

import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Venta_POS } from '@/types';

interface PosStatusAlertsProps {
    error: string | null;
    lastSale: Venta_POS | null;
}

export function PosStatusAlerts({ error, lastSale }: PosStatusAlertsProps) {
    if (!error && !lastSale) {
        return null;
    }

    if (error) {
        return (
            <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error en la Venta</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        );
    }

    if (lastSale) {
        return (
            <Alert variant="default" className="mb-4 bg-green-100 dark:bg-green-900">
                <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                <AlertTitle className="text-green-800 dark:text-green-200">Venta Completada</AlertTitle>
                <AlertDescription className="text-green-700 dark:text-green-300">
                    La venta #{lastSale.id} se ha registrado correctamente. Total: ${lastSale.total.toFixed(2)}
                </AlertDescription>
            </Alert>
        );
    }

    return null;
}
