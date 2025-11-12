import { BaseService } from '@/services/api/base.service';
import type { Producto, CreateProductoDto, UpdateProductoDto, PaginatedResponse } from '@/types';

class ProductosService extends BaseService {
    constructor() {
        super('/producto');
    }

    async searchProductos(query: string): Promise<Producto[]> {
        return this.get<Producto[]>(`/like/${query}`);
    }

    async getAllProductos(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Producto>> {
        return this.get<PaginatedResponse<Producto>>(`?page=${page}&limit=${limit}`);
    }

    async createProducto(data: CreateProductoDto): Promise<Producto> {
        return this.post<Producto, CreateProductoDto>('', data);
    }

    async updateProducto(id: number, data: UpdateProductoDto): Promise<Producto> {
        return this.put<Producto, UpdateProductoDto>(`/${id}`, data);
    }

    async deleteProducto(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const productosService = new ProductosService();
