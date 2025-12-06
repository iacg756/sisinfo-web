import { BaseService } from '@/services/api/base.service';
import { Devolucion, PaginatedResponse, PaginationQueryDto, CreateDevolucionDto } from '@/types';

class DevolucionesService extends BaseService {
    constructor() {
        super('/devolucion');
    }

    async getAllDevoluciones(params?: PaginationQueryDto): Promise<PaginatedResponse<Devolucion>> {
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
        return this.get<PaginatedResponse<Devolucion>>((queryString ? `?${queryString}` : ''));
    }

    async getDevolucionById(id: number): Promise<Devolucion> {
        return this.get<Devolucion>(`/${id}`);
    }

    async createDevolucion(data: CreateDevolucionDto): Promise<Devolucion> {
        return this.post<Devolucion, CreateDevolucionDto>('', data);
    }

    async updateDevolucion(id: number, data: Partial<Devolucion>): Promise<Devolucion> {
        return this.put<Devolucion, Partial<Devolucion>>(`/${id}`, data);
    }

    async deleteDevolucion(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const devolucionesService = new DevolucionesService();
