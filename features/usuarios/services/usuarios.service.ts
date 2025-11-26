import { BaseService } from '@/services/api/base.service';
import type { Usuario, UpdateUsuarioDto, CreateUsuarioDto, PaginatedResponse, PaginationQueryDto, UpdatePerfilClienteDto } from '@/types';

class UsuariosService extends BaseService {
    constructor() {
        super('/usuario');
    }

    async getAllUsuarios(params?: PaginationQueryDto): Promise<PaginatedResponse<Usuario>> {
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
        return this.get<PaginatedResponse<Usuario>>(queryString ? `?${queryString}` : '');
    }

    async createUsuario(data: CreateUsuarioDto): Promise<Usuario> {
        return this.post<Usuario, CreateUsuarioDto>('', data);
    }

    async updateUsuario(id: number, data: UpdateUsuarioDto): Promise<Usuario> {
        return this.put<Usuario, UpdateUsuarioDto>(`/${id}`, data);
    }

    async deleteUsuario(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }

    async getUsuarioById(id: number): Promise<Usuario> {
        return this.get<Usuario>(`/${id}`);
    }

    async getProfile(): Promise<Usuario> {
        return this.get<Usuario>('/perfil');
    }

    async updateProfile(data: UpdatePerfilClienteDto): Promise<Usuario> {
        return this.put<Usuario, UpdatePerfilClienteDto>('/perfil', data);
    }

    async getRepartidores(): Promise<PaginatedResponse<Usuario>> {
        return this.getAllUsuarios({ page: 1, limit: 1000, filter: { 'rol.nombre': 'repartidor' } });
    }
}

export const usuariosService = new UsuariosService();
