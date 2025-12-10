"use client";

import { useEffect } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { Pedido } from "@/types";
import { RepartidorPedidoCard } from "@/features/pedidos/components/repartidor/RepartidorPedidoCard";
import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRepartidorPedidos } from "@/features/pedidos/hooks/useRepartidorPedidos";

export default function RepartidorPedidosPage() {
    const { user } = useAuth();
    const {
        pedidos,
        loading,
        claimingId,
        fetchPedidos,
        claimPedido
    } = useRepartidorPedidos();

    useEffect(() => {
        fetchPedidos();
    }, []);

    const handleClaim = async (pedido: Pedido) => {
        if (!user?.id) return;
        await claimPedido(pedido.id, user.id);
    };

    return (
        <div className="container mx-auto p-4 md:p-8 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Pedidos Disponibles</h1>
                    <p className="text-muted-foreground">
                        Reclama pedidos para comenzar la entrega.
                    </p>
                </div>
                <Button variant="outline" size="icon" onClick={fetchPedidos} disabled={loading}>
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                </Button>
            </div>

            {loading && pedidos.length === 0 ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : pedidos.length === 0 ? (
                <div className="text-center py-12 border rounded-lg bg-muted/10">
                    <p className="text-muted-foreground">No hay pedidos pendientes en este momento.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
