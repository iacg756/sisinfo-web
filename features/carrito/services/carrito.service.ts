import { BaseService } from '@/services/api/base.service';
import type { Carrito_Compra, Detalle_Carrito } from '@/types';

interface AddToCartDto {
    productoId: number;
    cantidad: number;
}

interface UpdateCartQuantityDto {
    cantidad: number;
}

class CarritoService extends BaseService {
    constructor() {
        super('');
    }

    async getCarrito(): Promise<Carrito_Compra> {
        return this.get<Carrito_Compra>(`/carrito/mi-carrito`);
    }

    async agregarProducto(productoId: number, cantidad: number): Promise<Detalle_Carrito> {
        return this.post<Detalle_Carrito, AddToCartDto>(`/carrito`, { productoId, cantidad });
    }

    async actualizarCantidad(detalleId: number, cantidad: number): Promise<Detalle_Carrito> {
        return this.put<Detalle_Carrito, UpdateCartQuantityDto>(`/carrito/item/${detalleId}`, { cantidad });
    }

    async eliminarProducto(detalleId: number): Promise<void> {
        return this.delete<void>(`/carrito/item/${detalleId}`);
    }

    async vaciarCarrito(): Promise<void> {
        return this.delete<void>(`/carrito`);
    }
}

export const carritoService = new CarritoService();
