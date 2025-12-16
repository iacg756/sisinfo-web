import { BaseService } from '@/services/api/base.service';
import type { Producto, CreateProductoDto, UpdateProductoDto, PaginatedResponse, PaginationQueryDto, ReporteCompleto } from '@/types';

class ProductosService extends BaseService {
    constructor() {
        super('/producto');
    }


    async getAllProductos(params?: PaginationQueryDto): Promise<PaginatedResponse<Producto>> {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.search) queryParams.append('search', params.search);
        if (params?.searchFields) queryParams.append('searchFields', params.searchFields.join(','));
        if (params?.sortField) queryParams.append('sortField', params.sortField);
        if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
        if (params?.filter) {
            Object.entries(params.filter).forEach(([key, value]) => {
                queryParams.append(`filter[${key}]`, String(value));
            });
        }

        const queryString = queryParams.toString();
        return this.get<PaginatedResponse<Producto>>(queryString ? `?${queryString}` : '');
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

    async getReporteCompleto(): Promise<ReporteCompleto> {
        return this.get<ReporteCompleto>('/reporte/general');
    }
}

export const productosService = new ProductosService();
