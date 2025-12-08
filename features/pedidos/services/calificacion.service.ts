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
}

export const calificacionService = new CalificacionService();
