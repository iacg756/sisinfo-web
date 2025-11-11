import {BaseService} from '@/services/api/base.service';
import type {Lote, CreateLoteDto, UpdateLoteDto} from '@/types';

class LotesService extends BaseService {
    constructor() {
        super('/lote');
    }

    async getAllLotes(): Promise<Lote[]> {
        return this.get<Lote[]>('');
    }

    async createLote(data: CreateLoteDto): Promise<Lote> {
        return this.post<Lote, CreateLoteDto>('', data);
    }

    async updateLote(id: number, data: UpdateLoteDto): Promise<Lote> {
        return this.put<Lote, UpdateLoteDto>(`/${id}`, data);
    }

    async deleteLote(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const lotesService = new LotesService();
