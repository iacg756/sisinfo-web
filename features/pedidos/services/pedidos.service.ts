import {BaseService} from '@/services/api/base.service';
import type {CreatePedidoDto, PaginatedResponse, PaginationQueryDto, Pedido, UpdatePedidoDto} from '@/types';

class PedidosService extends BaseService {
    constructor() {
        super('/pedido');
    }

    async getAllPedidos(params?: PaginationQueryDto): Promise<PaginatedResponse<Pedido>> {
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
        console.log(queryParams);

        const queryString = queryParams.toString();
        return this.get<PaginatedResponse<Pedido>>(queryString ? `?${queryString}` : '');
    }

    async createPedido(data: CreatePedidoDto): Promise<Pedido> {
        return this.post<Pedido, CreatePedidoDto>('', data);
    }

    async updatePedido(id: number, data: UpdatePedidoDto): Promise<Pedido> {
        return this.put<Pedido, UpdatePedidoDto>(`/${id}`, data);
    }

    async deletePedido(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }

    async getPedidoById(id: number): Promise<Pedido> {
        return this.get<Pedido>(`/${id}`);
    }
}

export const pedidosService = new PedidosService();
