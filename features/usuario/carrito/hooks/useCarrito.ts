// features/carrito/hooks/useCarrito.ts
import { useState, useEffect } from 'react';
import { carritoService } from "@/features/usuario/carrito/services/carrito.service";
import type { Carrito_Compra, Detalle_Carrito } from '@/types';

export const useCarrito = () => {
  const [carrito, setCarrito] = useState<Carrito_Compra | null>(null);
  const [detallesCarrito, setDetallesCarrito] = useState<Detalle_Carrito[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cargar carrito y detalles al inicializar
  useEffect(() => {
    loadCarrito();
  }, []);

  const loadCarrito = async () => {
    try {
      setLoading(true);
      setError(null);
      const carritoData = await carritoService.getCarrito();
      const detallesData = await carritoService.getDetallesCarrito();
      
      setCarrito(carritoData);
      setDetallesCarrito(detallesData);
    } catch (err) {
      setError('Error al cargar el carrito');
      console.error('Error loading cart:', err);
    } finally {
      setLoading(false);
    }
  };

  const agregarProducto = async (productoId: number, cantidad: number) => {
    try {
      setError(null);
      const nuevoDetalle = await carritoService.agregarProducto(productoId, cantidad);
      setDetallesCarrito(prev => [...prev, nuevoDetalle]);
      return nuevoDetalle;
    } catch (err) {
      setError('Error al agregar producto al carrito');
      console.error('Error adding to cart:', err);
      throw err;
    }
  };

  const actualizarCantidad = async (detalleId: number, cantidad: number) => {
    try {
      setError(null);
      const detalleActualizado = await carritoService.actualizarCantidad(detalleId, cantidad);
      setDetallesCarrito(prev => 
        prev.map(detalle => detalle.id === detalleId ? detalleActualizado : detalle)
      );
      return detalleActualizado;
    } catch (err) {
      setError('Error al actualizar cantidad');
      console.error('Error updating cart item:', err);
      throw err;
    }
  };

  const eliminarProducto = async (detalleId: number) => {
    try {
      setError(null);
      await carritoService.eliminarProducto(detalleId);
      setDetallesCarrito(prev => prev.filter(detalle => detalle.id !== detalleId));
    } catch (err) {
      setError('Error al eliminar producto del carrito');
      console.error('Error removing from cart:', err);
      throw err;
    }
  };

  const eliminarProductos = async (detalleIds: number[]) => {
    try {
      setError(null);
      await carritoService.eliminarProductos(detalleIds);
      setDetallesCarrito(prev => prev.filter(detalle => !detalleIds.includes(detalle.id)));
    } catch (err) {
      setError('Error al eliminar los productos seleccionados');
      console.error('Error removing selected items from cart:', err);
      throw err;
    }
  };

  const limpiarCarrito = async () => {
    try {
      setError(null);
      await carritoService.limpiarCarrito();
      setDetallesCarrito([]);
    } catch (err) {
      setError('Error al limpiar el carrito');
      console.error('Error clearing cart:', err);
      throw err;
    }
  };

  const clearError = () => {
    setError(null);
  };

  // Cálculos útiles
  const totalItems = detallesCarrito.reduce((sum, detalle) => sum + detalle.cantidad, 0);
  const totalPrecio = detallesCarrito.reduce((sum, detalle) => 
    sum + (detalle.producto.precio * detalle.cantidad), 0
  );

  return {
    // Estado
    carrito,
    detallesCarrito,
    loading,
    error,
    
    // Acciones
    agregarProducto,
    actualizarCantidad,
    eliminarProducto,
    eliminarProductos,
    limpiarCarrito,
    reloadCarrito: loadCarrito,
    clearError,
    
    // Calculados
    totalItems,
    totalPrecio,
    estaVacio: detallesCarrito.length === 0
  };
};