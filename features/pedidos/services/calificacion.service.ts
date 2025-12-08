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

    async findAll(params?: any): Promise<any> {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.search) queryParams.append('search', params.search);
        if (params?.filter) {
            Object.entries(params.filter).forEach(([key, value]) => {
                queryParams.append(`filter[${key}]`, String(value));
            });
        }

        const queryString = queryParams.toString();
        return this.get(`calificacion${queryString ? `?${queryString}` : ''}`);
    }

    async deleteCalificacion(id: number): Promise<any> {
        return this.delete(`calificacion/${id}`);
    }
}

export const calificacionService = new CalificacionService();
