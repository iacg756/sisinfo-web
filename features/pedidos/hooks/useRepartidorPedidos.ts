import { useState, useCallback, useEffect } from "react";
import { pedidosService } from "@/features/pedidos/services/pedidos.service";
import { Pedido, SortOrder } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/features/auth/hooks/useAuth";

export type ArrivalState = 'idle' | 'arrived' | 'expired';

const getLocalStorageKey = (pedidoId: number) => `pedido_llegada_${pedidoId}`;

export function useRepartidorPedidos() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [activePedido, setActivePedido] = useState<Pedido | null>(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [claimingId, setClaimingId] = useState<number | null>(null);

    // New state for arrival flow
    const [arrivalState, setArrivalState] = useState<ArrivalState>('idle');
    const [countdown, setCountdown] = useState(0);

    // Effect to manage the countdown timer
    useEffect(() => {
        if (arrivalState !== 'arrived' || countdown <= 0) {
            return;
        }

        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setArrivalState('expired');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [arrivalState, countdown]);


    const clearArrivalState = (pedidoId: number) => {
        localStorage.removeItem(getLocalStorageKey(pedidoId));
        setArrivalState('idle');
        setCountdown(0);
    }

    const loadData = useCallback(async () => {
        if (!user?.id) {
            setLoading(false);
            return;
        };

        setLoading(true);
        try {
            const activeOrder = await pedidosService.getActivePedido(user.id);
            setActivePedido(activeOrder);

            if (activeOrder) {
                setPedidos([]);
                // Check local storage for arrival state
                const arrivalKey = getLocalStorageKey(activeOrder.id);
                const expirationTime = localStorage.getItem(arrivalKey);

                if (expirationTime) {
                    const remainingTime = Math.floor((Number(expirationTime) - Date.now()) / 1000);
                    if (remainingTime > 0) {
                        setArrivalState('arrived');
                        setCountdown(remainingTime);
                    } else {
                        setArrivalState('expired');
                        setCountdown(0);
                    }
                } else {
                    setArrivalState('idle');
                    setCountdown(0);
                }

            } else {
                setActivePedido(null);
                const response = await pedidosService.getAllPedidos({
                    page: 1,
                    limit: 100, // Fetch more available orders
                    filter: { estado: 'pendiente', tipo_entrega: "domicilio" },
                    sortField: 'creado_en',
                    sortOrder: SortOrder.ASC
                });
                setPedidos(response.data);
            }
        } catch (error) {
            console.error("Error loading repartidor data:", error);
            toast({
                title: "Error",
                description: "No se pudieron cargar los datos.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    }, [user, toast]);

    const claimPedido = async (pedidoId: number) => {
        if (!user?.id) return;
        setClaimingId(pedidoId);
        try {
            await pedidosService.tomarPedido(pedidoId, user.id);
            toast({
                title: "¡Pedido Reclamado!",
                description: `Ahora eres el responsable del pedido #${pedidoId}.`,
            });
            await loadData();
        } catch (error) {
            console.error("Error claiming pedido:", error);
            toast({
                title: "Error",
                description: "Este pedido ya fue tomado o no está disponible.",
                variant: "destructive",
            });
            await loadData();
        } finally {
            setClaimingId(null);
        }
    };

    const handleArrival = (pedidoId: number) => {
        const expirationTime = Date.now() + 15 * 60 * 1000; // 15 minutes in milliseconds
        localStorage.setItem(getLocalStorageKey(pedidoId), String(expirationTime));
        setArrivalState('arrived');
        setCountdown(900); // 15 minutes in seconds
    }

    const marcarComoEntregado = async (pedidoId: number) => {
        if (!user?.id) return;
        setActionLoading(true);
        try {
            await pedidosService.marcarComoEntregado(pedidoId, user.id);
            toast({
                title: "¡Pedido Entregado!",
                description: `El pedido #${pedidoId} ha sido completado.`,
            });
            clearArrivalState(pedidoId);
            await loadData();
        } catch (error) {
            console.error("Error marking as delivered:", error);
            toast({
                title: "Error",
                description: "No se pudo marcar el pedido como entregado.",
                variant: "destructive",
            });
        } finally {
            setActionLoading(false);
        }
    };

    const cancelarPedido = async (pedidoId: number, motivo: string) => {
        if (!user?.id) return;
        setActionLoading(true);
        try {
            await pedidosService.cancelarPedido(pedidoId, motivo);
            toast({
                title: "Pedido Cancelado",
                description: `Has cancelado el pedido #${pedidoId}.`,
            });
            clearArrivalState(pedidoId);
            await loadData();
        } catch (error) {
            console.error("Error cancelling pedido:", error);
            toast({
                title: "Error",
                description: "No se pudo cancelar el pedido.",
                variant: "destructive",
            });
        } finally {
            setActionLoading(false);
        }
    };

    return {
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
    };
}
