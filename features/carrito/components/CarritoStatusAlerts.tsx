"use client";

import React from 'react';
import {Alert, AlertDescription, AlertTitle} from '@/components/ui/alert';
import {AlertCircle, CheckCircle} from 'lucide-react';

interface CarritoStatusAlertsProps {
    error: string | null;
    lastSale?: any; // Replace with a proper type if you have one for sales
}

export function CarritoStatusAlerts({error, lastSale}: CarritoStatusAlertsProps) {
    if (!error && !lastSale) {
        return null;
    }

    return (
        <div className="mb-4">
            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            {lastSale && (
                <Alert>
                    <CheckCircle className="h-4 w-4"/>
                    <AlertTitle>Venta Completada</AlertTitle>
                    <AlertDescription>
                        La venta #{lastSale.id} se ha completado con éxito.
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}
