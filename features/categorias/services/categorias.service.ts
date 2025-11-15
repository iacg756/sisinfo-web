import {BaseService} from '@/services/api/base.service';
import type {Categoria, CreateCategoriaDto, UpdateCategoriaDto, PaginatedResponse, PaginationQueryDto} from '@/types';

class CategoriasService extends BaseService {
    constructor() {
        super('/categoria');
    }

    async searchCategorias(query: string): Promise<Categoria[]> {
        return this.get<Categoria[]>(`/like/${query}`);
    }

    async getAllCategorias(params?: PaginationQueryDto): Promise<PaginatedResponse<Categoria>> {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.search) queryParams.append('search', params.search);
        if (params?.sortField) queryParams.append('sortField', params.sortField);
        if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
        if (params?.searchFields) queryParams.append('searchFields', params.searchFields.join(','));
        
        const queryString = queryParams.toString();
        return this.get<PaginatedResponse<Categoria>>(queryString ? `?${queryString}` : '');
    }

    async createCategoria(data: CreateCategoriaDto): Promise<Categoria> {
        return this.post<Categoria, CreateCategoriaDto>('', data);
    }

    async updateCategoria(id: number, data: UpdateCategoriaDto): Promise<Categoria> {
        return this.put<Categoria, UpdateCategoriaDto>(`/${id}`, data);
    }

    async deleteCategoria(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const categoriasService = new CategoriasService();
