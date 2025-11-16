import {BaseService} from '@/services/api/base.service';
import type {Proveedor, CreateProveedorDto, UpdateProveedorDto, PaginatedResponse, PaginationQueryDto} from '@/types';

class ProveedoresService extends BaseService {
    constructor() {
        super('/proveedor');
    }

    async searchProveedores(query: string): Promise<Proveedor[]> {
        return this.get<Proveedor[]>(`/like/${query}`);
    }

    async getAllProveedores(params?: PaginationQueryDto): Promise<PaginatedResponse<Proveedor>> {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.search) queryParams.append('search', params.search);
        if (params?.sortField) queryParams.append('sortField', params.sortField);
        if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
        if (params?.searchFields) queryParams.append('searchFields', params.searchFields.join(','));
        
        const queryString = queryParams.toString();
        return this.get<PaginatedResponse<Proveedor>>(queryString ? `?${queryString}` : '');
    }

    async createProveedor(data: CreateProveedorDto): Promise<Proveedor> {
        return this.post<Proveedor, CreateProveedorDto>('', data);
    }

    async updateProveedor(id: number, data: UpdateProveedorDto): Promise<Proveedor> {
        return this.put<Proveedor, UpdateProveedorDto>(`/${id}`, data);
    }

    async deleteProveedor(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const proveedoresService = new ProveedoresService();
