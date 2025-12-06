"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useVentasPosHistorial } from '@/features/ventas-pos/hooks/useVentasPosHistorial';
import { VentaPosCard } from '@/features/ventas-pos/components/VentaPosCard';
import { Loader2, ShoppingBag } from "lucide-react";
import { Venta_POS } from '@/types';
import { VentaPosDetallesDialog } from '@/features/ventas-pos/components/VentaPosDetallesDialog';
import { GestionarDevolucionVentaDialog } from '@/features/devoluciones/components/ventas/GestionarDevolucionVentaDialog';

export default function HistorialVentasPage() {
    const { ventas, loading, error, fetchVentas } = useVentasPosHistorial();
    
    const [selectedVenta, setSelectedVenta] = useState<Venta_POS | null>(null);
    const [isDetailsOpen, setIsDetailsOpen] = useState(false);
    
    const [devolucionVenta, setDevolucionVenta] = useState<Venta_POS | null>(null);
    const [isReturnDialogOpen, setIsReturnDialogOpen] = useState(false);

    const fetchSales = useCallback(() => {
        fetchVentas({ page: 1, limit: 100 });
    }, [fetchVentas]);

    useEffect(() => {
        fetchSales();
    }, [fetchSales]);

    const handleViewDetails = (venta: Venta_POS) => {
        setSelectedVenta(venta);
        setIsDetailsOpen(true);
    };

    const handleReturn = (venta: Venta_POS) => {
        setDevolucionVenta(venta);
        setIsReturnDialogOpen(true);
    };

    const handleReturnSuccess = () => {
        fetchSales(); // Refetch sales to update any status if needed in the future
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] w-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">Cargando historial de ventas...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto p-4 text-center">
                 <p className="text-red-500">{error}</p>
            </div>
        );
    }

    return (
        <div className="w-full py-8 px-6 md:px-20">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Historial de Ventas POS</h1>
                    <p className="text-muted-foreground mt-1">
                        Registro de todas las ventas de punto de venta.
                    </p>
                </div>
            </div>

            {ventas.length === 0 ? (
                 <div className="flex flex-col items-center justify-center py-16 text-center border rounded-xl bg-muted/10 border-dashed">
                    <div className="bg-muted rounded-full p-4 mb-4">
                        <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No hay ventas registradas</h3>
                    <p className="text-muted-foreground max-w-sm mb-6">
                        Aún no se ha realizado ninguna venta en el punto de venta.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {ventas.map((venta) => (
                        <VentaPosCard
                            key={venta.id}
                            venta={venta}
                            onViewDetails={handleViewDetails}
                            onReturn={handleReturn}
                        />
                    ))}
                </div>
            )}
            
            <VentaPosDetallesDialog
                open={isDetailsOpen}
                onOpenChange={setIsDetailsOpen}
                venta={selectedVenta}
            />

            <GestionarDevolucionVentaDialog
                open={isReturnDialogOpen}
                onOpenChange={setIsReturnDialogOpen}
                venta={devolucionVenta}
                onSuccess={handleReturnSuccess}
            />
        </div>
    );
}