import {BaseService} from '@/services/api/base.service';
import type { Carrito_Compra, Detalle_Carrito } from '@/types';

interface AddToCartDto {
    productoId: number;
    cantidad: number;
}

interface UpdateCartQuantityDto {
    cantidad: number;
}

interface BulkDeleteDto {
    ids: number[];
}

class CarritoService extends BaseService {
    constructor() {
        super('/carrito');
    }

    async getCarrito(): Promise<Carrito_Compra> {
        return this.get<Carrito_Compra>('');
    }

    async getDetallesCarrito(): Promise<Detalle_Carrito[]> {
        return this.get<Detalle_Carrito[]>('/detalles');
    }

    async agregarProducto(productoId: number, cantidad: number): Promise<Detalle_Carrito> {
        return this.post<Detalle_Carrito, AddToCartDto>('/detalles', { productoId, cantidad });
    }

    async actualizarCantidad(detalleId: number, cantidad: number): Promise<Detalle_Carrito> {
        return this.put<Detalle_Carrito, UpdateCartQuantityDto>(`/detalles/${detalleId}`, { cantidad });
    }

    async eliminarProducto(detalleId: number): Promise<void> {
        return this.delete<void>(`/detalles/${detalleId}`);
    }

    async eliminarProductos(detalleIds: number[]): Promise<void> {
        return this.post<void, BulkDeleteDto>('/detalles/bulk-delete', { ids: detalleIds });
    }
}

export const carritoService = new CarritoService();