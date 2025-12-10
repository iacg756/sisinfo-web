import { useState, useEffect, useCallback } from 'react';
import { Pedido } from '@/types';
import { pedidosService } from '@/features/pedidos/services/pedidos.service';
import { useAuth } from '@/features/auth/hooks/useAuth';

export function useMisPedidos() {
    const { user } = useAuth();
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchPedidos = useCallback(async () => {
        if (!user) return;

        setLoading(true);
        setError(null);
        try {
            const data = await pedidosService.getPedidosUsuario(user.id);
            setPedidos(data);
        } catch (err: any) {
            setError(err.message || 'Error al cargar los pedidos');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            fetchPedidos();
        }
    }, [user, fetchPedidos]);

    const cancelarPedido = async (id: number, motivo?: string) => {
        try {
            await pedidosService.cancelarPedido(id, motivo);
            await fetchPedidos();
            return true;
        } catch (err: any) {
            console.error(err);
            return false;
        }
    };

    const updatePedido = async (id: number, data: any) => {
        try {
            await pedidosService.updatePedido(id, data);
            await fetchPedidos();
            return true;
        } catch (err: any) {
            console.error(err);
            throw err;
        }
    };

    return {
        pedidos,
        loading,
        error,
        fetchPedidos,
        cancelarPedido,
        updatePedido,
    };
}
