// features/carrito/services/carrito.service.ts
import type { Carrito_Compra, Detalle_Carrito } from '@/types';

// Simulación de API - luego reemplazar con llamadas reales
const API_BASE_URL = '/api';

export const carritoService = {
  // Obtener el carrito del usuario actual
  async getCarrito(): Promise<Carrito_Compra> {
    // Temporal: simulación de datos
    return {
      id: 1,
      usuario: { id: 1, nombre: 'Usuario', email: 'usuario@ejemplo.com' } as any
    };
  },

  // Obtener los detalles del carrito
  async getDetallesCarrito(): Promise<Detalle_Carrito[]> {
    // Temporal: array vacío para empezar
    return [];
  },

  // Agregar producto al carrito
  async agregarProducto(productoId: number, cantidad: number): Promise<Detalle_Carrito> {
    const response = await fetch(`${API_BASE_URL}/carrito/agregar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productoId, cantidad }),
    });
    if (!response.ok) throw new Error('Error al agregar producto al carrito');
    return response.json();
  },

  // Actualizar cantidad de un producto en el carrito
  async actualizarCantidad(detalleId: number, cantidad: number): Promise<Detalle_Carrito> {
    const response = await fetch(`${API_BASE_URL}/carrito/actualizar/${detalleId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ cantidad }),
    });
    if (!response.ok) throw new Error('Error al actualizar cantidad');
    return response.json();
  },

  // Eliminar producto del carrito
  async eliminarProducto(detalleId: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/carrito/eliminar/${detalleId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al eliminar producto del carrito');
  },

  // Limpiar todo el carrito
  async limpiarCarrito(): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/carrito/limpiar`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al limpiar carrito');
  },
};