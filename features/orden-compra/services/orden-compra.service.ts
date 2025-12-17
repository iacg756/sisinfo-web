import { BaseService } from '@/services/api/base.service';
import type {
    Orden_Compra,
    CreateOrdenCompraDto,
    UpdateOrdenCompraDto,
    PaginatedResponse,
    PaginationQueryDto
} from '@/types';

class OrdenCompraService extends BaseService {
    constructor() {
        super('/ordencompra');
    }

    async getAllOrdenesCompra(params?: PaginationQueryDto): Promise<PaginatedResponse<Orden_Compra>> {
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
        return this.get<PaginatedResponse<Orden_Compra>>(queryString ? `?${queryString}` : '');
    }

    async getOrdenCompra(id: number): Promise<Orden_Compra> {
        return this.get<Orden_Compra>(`/${id}`);
    }

    async createOrdenCompra(data: CreateOrdenCompraDto): Promise<Orden_Compra> {
        return this.post<Orden_Compra, CreateOrdenCompraDto>('', data);
    }

    async updateOrdenCompra(id: number, data: UpdateOrdenCompraDto): Promise<Orden_Compra> {
        return this.put<Orden_Compra, UpdateOrdenCompraDto>(`/${id}`, data);
    }

    async deleteOrdenCompra(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }

    async obtenerResumenProveedores(): Promise<any[]> {
        return this.get<any[]>('/resumenproveedores');
    }
}

export const ordenCompraService = new OrdenCompraService();
