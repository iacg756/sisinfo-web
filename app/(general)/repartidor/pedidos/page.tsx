"use client";

import { useEffect } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { Pedido } from "@/types";
import { RepartidorPedidoCard } from "@/features/pedidos/components/repartidor/RepartidorPedidoCard";
import { Loader2, RefreshCw, Frown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRepartidorPedidos } from "@/features/pedidos/hooks/useRepartidorPedidos";
import { ActivePedidoView } from "@/features/pedidos/components/repartidor/ActivePedidoView";

export default function RepartidorPedidosPage() {
    const {
        pedidos,
        activePedido,
        loading,
        actionLoading,
        claimingId,
        arrivalState,
        countdown,
        loadData,
        claimPedido,
        handleArrival,
        marcarComoEntregado,
        cancelarPedido,
    } = useRepartidorPedidos();

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleClaim = async (pedido: Pedido) => {
        await claimPedido(pedido.id);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen w-full">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        )
    }

    if (activePedido) {
        return (
            <ActivePedidoView
                pedido={activePedido}
                onMarcarEntregado={marcarComoEntregado}
                onCancelar={cancelarPedido}
                onArrival={handleArrival}
                loading={actionLoading}
                arrivalState={arrivalState}
                countdown={countdown}
            />
        )
    }

    return (
        <div className="container mx-auto p-4 md:p-8 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Pedidos Disponibles</h1>
                    <p className="text-muted-foreground">
                        Reclama un pedido para comenzar la entrega.
                    </p>
                </div>
                <Button variant="outline" size="icon" onClick={loadData} disabled={loading}>
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                </Button>
            </div>

            {pedidos.length === 0 ? (
                <div className="text-center py-20 border rounded-lg bg-muted/20 flex flex-col items-center">
                    <Frown className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold">No hay pedidos pendientes</h3>
                    <p className="text-muted-foreground mt-2">Vuelve a intentarlo más tarde.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {pedidos.map((pedido) => (
                        <RepartidorPedidoCard
                            key={pedido.id}
                            pedido={pedido}
                            onClaim={handleClaim}
                            loading={claimingId === pedido.id}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
