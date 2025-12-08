import { BaseService } from '@/services/api/base.service';

interface CreateCalificacionDto {
    puntaje: number;
    comentario?: string;
    pedido_id: number;
}

class CalificacionService extends BaseService {
    constructor() {
        super('/');
    }

    async create(data: CreateCalificacionDto): Promise<any> {
        return this.post<any, CreateCalificacionDto>('calificacion', data);
    }

    async findAll(query?: any): Promise<any> {
        const queryString = query ? '?' + new URLSearchParams(query).toString() : '';
        return this.get(`calificacion${queryString}`);
    }

    async deleteCalificacion(id: number): Promise<any> {
        return this.delete(`calificacion/${id}`);
    }
}

export const calificacionService = new CalificacionService();
