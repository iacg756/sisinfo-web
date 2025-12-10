import { useState, useCallback } from "react";
import { pedidosService } from "@/features/pedidos/services/pedidos.service";
import { Pedido, SortOrder } from "@/types";
import { useToast } from "@/hooks/use-toast";

export function useRepartidorPedidos() {
    const { toast } = useToast();
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [loading, setLoading] = useState(true);
    const [claimingId, setClaimingId] = useState<number | null>(null);

    const fetchPedidos = useCallback(async () => {
        setLoading(true);
        try {
            // Fetch pending orders
            const response = await pedidosService.getAllPedidos({
                page: 1,
                filter: { estado: 'pendiente', tipo_entrega:"domicilio" },
                sortField: 'creado_en',
                sortOrder: SortOrder.DESC
            });
            setPedidos(response.data);
        } catch (error) {
            console.error("Error fetching pedidos:", error);
            toast({
                title: "Error",
                description: "No se pudieron cargar los pedidos disponibles.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    const claimPedido = async (pedidoId: number, userId: number) => {
        setClaimingId(pedidoId);
        try {
            await pedidosService.claimPedido(pedidoId, userId);
            toast({
                title: "¡Pedido Reclamado!",
                description: `Has reclamado el pedido #${pedidoId}.`,
            });
            // Remove from list
            setPedidos(prev => prev.filter(p => p.id !== pedidoId));
        } catch (error) {
            console.error("Error claiming pedido:", error);
            toast({
                title: "Error",
                description: "No se pudo reclamar el pedido. Intenta nuevamente.",
                variant: "destructive",
            });
        } finally {
            setClaimingId(null);
        }
    };

    return {
        pedidos,
        loading,
        claimingId,
        fetchPedidos,
        claimPedido
    };
}
