import {BaseService} from '@/services/api/base.service';
import type {Usuario, CreateUsuarioDto, UpdateUsuarioDto} from '@/types';

class UsuariosService extends BaseService {
    constructor() {
        super('/usuario');
    }

    async getAllUsuarios(): Promise<Usuario[]> {
        return this.get<Usuario[]>('');
    }

    async updateUsuario(id: number, data: UpdateUsuarioDto): Promise<Usuario> {
        return this.put<Usuario, UpdateUsuarioDto>(`/${id}`, data);
    }

    async deleteUsuario(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const usuariosService = new UsuariosService();
