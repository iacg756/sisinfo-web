"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCarrito } from '@/features/carrito/hooks/useCarrito';
import { usePedido } from '@/features/pedidos/hooks/usePedido';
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
  const [total, setTotal] = useState<number>(0);
  const [userData, setUserData] = useState<UserData | null>(null);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  // Use usePedido hook
  const { createPedido, loading: submitting, error: submitError } = usePedido();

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

  const { detallesCarrito, subtotal: cartSubtotal, loading: cartLoading } = useCarrito();

  // Use cartSubtotal directly
  useEffect(() => {
    setTotal(cartSubtotal);
  }, [cartSubtotal]);

  const cartItems = useMemo(() => {
    return detallesCarrito.map(detalle => ({
      id: String(detalle.producto.id),
      name: detalle.producto.nombre,
      qty: detalle.cantidad,
      price: detalle.producto.precio,
    }));
  }, [detallesCarrito]);

  const submitPedido = useCallback(async (payload: Omit<CreatePedidoDto, 'cliente_id'>) => {
    if (!isAuthenticated) {
      throw new Error('Debe iniciar sesión para crear un pedido');
    }

    try {
      // Validación adicional para pedidos programados
      if (requiereProgramacion && !payload.fecha_entrega) {
        throw new Error('Para pedidos mayores a 500 Bs, debe seleccionar una fecha y hora de entrega');
      }

      // Validar que la fecha no exceda una semana
      if (payload.fecha_entrega) {
        const fechaProgramada = new Date(payload.fecha_entrega);
        const fechaMaxima = new Date();
        fechaMaxima.setDate(fechaMaxima.getDate() + 7);

        if (fechaProgramada > fechaMaxima) {
          throw new Error('La fecha de programación no puede superar los 7 días');
        }

        if (fechaProgramada < new Date()) {
          throw new Error('La fecha de programación no puede ser en el pasado');
        }
      }

      const body: CreatePedidoDto = {
        // cliente_id is handled by usePedido -> createPedidoUsuario
        tipo_entrega: 'retiro_tienda',
        metodo_pago: payload.metodo_pago,
        fecha_entrega: payload.fecha_entrega,
        direccion_envio: 'Retiro en tienda', // Default for pickup
        // costo_envio_calculado: 0, // Removed
        codigo_cupon: payload.codigo_cupon,
        zona_id: 1, // Default zone for pickup, or maybe undefined? Let's use 1 for now as it might be required.
        notas: payload.notas,
        latitud: payload.latitud,
        longitud: payload.longitud
      };

      await createPedido(body);

      // Success handling is done in usePedido (toast + redirect)

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'No se pudo crear el pedido';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive'
      });
      // We don't re-throw here because usePedido handles its own errors, 
      // but we handle validation errors here.
    }
  }, [requiereProgramacion, toast, isAuthenticated, createPedido]);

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
    loading: submitting, // Map submitting from usePedido to loading
    submitting,
    total,
    requiereProgramacion,
    userData,
    isAuthenticated,
    submitPedido,
    reload: () => { }, // No-op as we use useCarrito
    checkCupon,
    cartItems,
    cartLoading
  };
}