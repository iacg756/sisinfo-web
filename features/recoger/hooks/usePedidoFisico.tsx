"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { carritoService } from '@/features/carrito/services/carrito.service';
import { pedidoFisicoService } from '@/features/recoger/services/pedido-fisico.service';
import { cuponService } from '@/features/recoger/services/cupon.service';
import { useAuth } from '@/features/auth/context/AuthContext';
import type { CreatePedidoDto } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface UserData {
  id: number;
  nombre: string;
  email: string;
  ci?: string;
  telefono?: string;
  direccion?: string;
}

export function usePedidoFisico() {
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [total, setTotal] = useState<number>(0);
  const [userData, setUserData] = useState<UserData | null>(null);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const requiereProgramacion = useMemo(() => total > 500, [total]);

  // Cargar datos del usuario desde el contexto de autenticación
  useEffect(() => {
    if (user && isAuthenticated) {
      setUserData({
        id: user.id,
        nombre: user.nombre || 'Usuario',
        email: user.email,
        ci: user.ci,
        telefono: user.telefono,
        direccion: user.direccion,
      });
    }
  }, [user, isAuthenticated]);

  const loadCartTotal = useCallback(async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    try {
      const carrito = await carritoService.getCarrito();
      const cartTotal = carrito.detalles?.reduce((sum, item) => {
        const itemPrice = item.producto?.precio ?? 0;
        const itemQuantity = item.cantidad ?? 0;
        return sum + (itemPrice * itemQuantity);
      }, 0) ?? 0;
      setTotal(cartTotal);
    } catch (err) {
      console.error('Error cargando carrito', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const loadExistingPedido = useCallback(async () => {
    // COMENTADO TEMPORALMENTE - No hay endpoint para esto
    console.log('Carga de pedido existente deshabilitada temporalmente');
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadCartTotal();
      loadExistingPedido();
    }
  }, [loadCartTotal, loadExistingPedido, isAuthenticated]);

  const submitPedido = useCallback(async (payload: Omit<CreatePedidoDto, 'cliente_id'>) => {
    if (!isAuthenticated) {
      throw new Error('Debe iniciar sesión para crear un pedido');
    }

    setSubmitting(true);
    try {
      // Validación adicional para pedidos programados
      if (requiereProgramacion && !payload.fecha_entrega_programada) {
        throw new Error('Para pedidos mayores a 500 Bs, debe seleccionar una fecha y hora de entrega');
      }

      const body: CreatePedidoDto = {
        cliente_id: userData?.id ?? user?.id ?? 0, // Usar el ID del usuario autenticado
        tipo_entrega: 'retiro_tienda',
        metodo_pago: payload.metodo_pago,
        total: payload.total,
        fecha_entrega_programada: payload.fecha_entrega_programada,
        direccion_envio: '',
        costo_envio_calculado: 0,
        cupon_codigo: payload.cupon_codigo,
      };

      const created = await pedidoFisicoService.createPedido(body);

      toast({
        title: 'Pedido creado',
        description: payload.fecha_entrega_programada
          ? `Tu pedido fue programado para el ${new Date(payload.fecha_entrega_programada).toLocaleDateString()}`
          : 'Tu pedido fue creado correctamente'
      });
      router.push('/cliente');
      return created;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'No se pudo crear el pedido';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive'
      });
      throw err;
    } finally {
      setSubmitting(false);
    }
  }, [requiereProgramacion, toast, isAuthenticated, userData, router, user]);

  const checkCupon = useCallback(async (codigo: string) => {
    if (!codigo || !isAuthenticated) return null;
    try {
      const cupon = await cuponService.getByCodigo(codigo);
      if (!cupon) return null;

      let discount = 0;
      if (cupon.es_porcentaje) {
        discount = (total * cupon.valor) / 100;
      } else {
        discount = cupon.valor;
      }

      // Ensure discount doesn't exceed total
      if (discount > total) {
        discount = total;
      }

      const totalConDescuento = total - discount;

      return {
        cupon,
        discount,
        newTotal: totalConDescuento,
      };
    } catch (err: any) {
      console.error('Error validando cupon', err);
      const msg = err.response?.data?.message || 'Error al validar cupón';
      toast({
        title: 'Error',
        description: msg,
        variant: 'destructive'
      });
      return null;
    }
  }, [total, isAuthenticated, toast]);

  return {
    loading,
    submitting,
    total,
    requiereProgramacion,
    userData,
    isAuthenticated,
    submitPedido,
    reload: () => {
      loadCartTotal();
      loadExistingPedido();
    },
    checkCupon,
  };
}