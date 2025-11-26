import { useState, useEffect } from 'react';
import { pedidoService } from '@/services/pedido.service';
import { useAuth } from '@/features/auth/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { CreatePedidoDto, ZonaGeografica } from '@/types';
import { useRouter } from 'next/navigation';
import { useCarrito } from '@/features/carrito/hooks/useCarrito';

export const usePedido = () => {
    const { user } = useAuth();
    const { toast } = useToast();
    const router = useRouter();
    const { clearCart } = useCarrito();

    const [loading, setLoading] = useState(false);
    const [zonas, setZonas] = useState<ZonaGeografica[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchZonas();
    }, []);

    const fetchZonas = async () => {
        try {
            const data = await pedidoService.getZonas();
            setZonas(data);
        } catch (err) {
            console.error("Error fetching zonas:", err);
            // Don't block UI if zones fail, just log it
        }
    };

    const createPedido = async (data: CreatePedidoDto) => {
        if (!user) {
            toast({
                title: "Error",
                description: "Debes iniciar sesión para realizar un pedido",
                variant: "destructive",
            });
            return;
        }

        setLoading(true);
        setError(null);

        try {
            await pedidoService.createPedido(user.id, data);
            toast({
                title: "¡Pedido realizado!",
                description: "Tu pedido ha sido registrado exitosamente.",
            });
            clearCart();
            router.push('/cliente/pedidos'); // Redirect to orders page
        } catch (err: any) {
            console.error("Error creating pedido:", err);
            const message = err.response?.data?.message || "Ocurrió un error al procesar tu pedido.";
            setError(message);
            toast({
                title: "Error",
                description: message,
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    return {
        createPedido,
        zonas,
        loading,
        error
    };
};
