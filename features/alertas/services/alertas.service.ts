import { BaseService } from '@/services/api/base.service';
import type { Alerta, CreateAlertaDto } from '@/types';

class AlertasService extends BaseService {
    constructor() {
        super('/alertas');
    }

    async getAllAlertas(): Promise<Alerta[]> {
        return this.get<Alerta[]>('');
    }

    async getAlertasByUsuario(userId: number): Promise<Alerta[]> {
        return this.get<Alerta[]>(`/usuario/${userId}`);
    }

    async getOneAlerta(id: number): Promise<Alerta> {
        return this.get<Alerta>(`/${id}`);
    }

    async createAlerta(data: CreateAlertaDto): Promise<Alerta> {
        return this.post<Alerta, CreateAlertaDto>('', data);
    }

    async deleteAlerta(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const alertasService = new AlertasService();
