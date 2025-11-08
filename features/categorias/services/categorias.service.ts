import {BaseService} from '@/services/api/base.service';
import type {Categoria, CreateCategoriaDto} from '@/types';

class CategoriasService extends BaseService {
    constructor() {
        super('/categoria');
    }

    async searchCategorias(query: string): Promise<Categoria[]> {
        return this.get<Categoria[]>(`/like/${query}`);
    }

    async getAllCategorias(): Promise<Categoria[]> {
        return this.get<Categoria[]>('');
    }


    async createCategoria(data: CreateCategoriaDto): Promise<Categoria> {
        return this.post<Categoria, CreateCategoriaDto>('', data);
    }

    async updateCategoria(id: number, data: Partial<Categoria>): Promise<Categoria> {
        return this.put<Categoria, Partial<Categoria>>(`/${id}`, data);
    }

    async deleteCategoria(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const categoriasService = new CategoriasService();
