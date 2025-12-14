import { BaseService } from '@/services/api/base.service';
import type { CreatePedidoDto, PaginatedResponse, PaginationQueryDto, Pedido, UpdatePedidoDto, ZonaGeografica } from '@/types';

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
                if (value)
                    queryParams.append(`filter[${key}]`, String(value));
            });
        }

        const queryString = queryParams.toString();
        return this.get<PaginatedResponse<Pedido>>((queryString ? `?${queryString}` : ''));
    }

    async getActivePedido(repartidorId: number): Promise<Pedido | null> {
        const params: PaginationQueryDto = {
            limit: 1,
            filter: {
                'repartidor.id': repartidorId,
                'estado': 'en_camino'
            }
        };
        const response = await this.getAllPedidos(params);
        return response.data.length > 0 ? response.data[0] : null;
    }

    async createPedido(data: CreatePedidoDto): Promise<Pedido> {
        return this.post<Pedido, CreatePedidoDto>('', data);
    }

    async updatePedido(id: number, data: UpdatePedidoDto): Promise<Pedido> {
        const payload = {
            ...data,
            repartidor_id: data.repartidor_id,
        };
        // delete (payload as any).repartidorId; // No longer needed if we use correct types
        return this.patch<Pedido, any>(`pedido/${id}/editardetalles`, payload);
    }

    async cancelarPedido(id: number, motivo: string = 'Cancelación por usuario'): Promise<void> {
        return this.put<void, { motivo: string }>((`/cancelar/${id}`), { motivo });
    }

    async tomarPedido(pedidoId: number, repartidorId: number): Promise<Pedido> {
        return this.post<Pedido, {}>(`/${pedidoId}/tomar/${repartidorId}`, {});
    }

    async marcarComoEntregado(pedidoId: number, repartidorId: number): Promise<Pedido> {
        return this.post<Pedido, {}>(`/${pedidoId}/entregado/${repartidorId}`, {});
    }

    async deletePedido(id: number): Promise<void> {
        return this.cancelarPedido(id);
    }

    async getPedidoById(id: number): Promise<Pedido> {
        return this.get<Pedido>(`/${id}`);
    }


    async getZonas(): Promise<ZonaGeografica[]> {
        return this.get<ZonaGeografica[]>('/../zona-geografica');
    }

    async getPedidosUsuario(usuarioId: number): Promise<Pedido[]> {
        return this.get<Pedido[]>(`/usuario/${usuarioId}`);
    }

    async createPedidoUsuario(usuarioId: number, data: CreatePedidoDto): Promise<any> {
        return this.post<any, CreatePedidoDto>(`/usuario/${usuarioId}`, data);
    }
}

export const pedidosService = new PedidosService();