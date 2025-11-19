import { BaseService } from '@/services/api/base.service';
import type { Carrito_Compra, Detalle_Carrito } from '@/types';

interface AddToCartDto {
    productoId: number;
    cantidad: number;
}

interface UpdateCartQuantityDto {
    cantidad: number;
}

// TODO: Replace with actual user ID from auth context
const userId = 1;

class CarritoService extends BaseService {
    constructor() {
        super('');
    }

    async getCarrito(): Promise<Carrito_Compra> {
        return this.get<Carrito_Compra>(`/carrito/${userId}`);
    }

    async agregarProducto(productoId: number, cantidad: number): Promise<Detalle_Carrito> {
        return this.post<Detalle_Carrito, AddToCartDto>(`/carrito/${userId}`, { productoId, cantidad });
    }

    async actualizarCantidad(detalleId: number, cantidad: number): Promise<Detalle_Carrito> {
        return this.put<Detalle_Carrito, UpdateCartQuantityDto>(`/carrito/item/${userId}/${detalleId}`, { cantidad });
    }

    async eliminarProducto(detalleId: number): Promise<void> {
        return this.delete<void>(`/carrito/item/${userId}/${detalleId}`);
    }

    async vaciarCarrito(): Promise<void> {
        return this.delete<void>(`/carrito/${userId}`);
    }
}

export const carritoService = new CarritoService();
