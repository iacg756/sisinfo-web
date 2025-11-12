import {BaseService} from '@/services/api/base.service';
import type {Lote, CreateLoteDto, UpdateLoteDto, PaginatedResponse, PaginationQueryDto} from '@/types';

class LotesService extends BaseService {
    constructor() {
        super('/lote');
    }

    async getAllLotes(params?: PaginationQueryDto): Promise<PaginatedResponse<Lote>> {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.search) queryParams.append('search', params.search);
        if (params?.searchFields) queryParams.append('searchFields', params.searchFields.join(','));
        if (params?.sortField) queryParams.append('sortField', params.sortField);
        if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
        
        const queryString = queryParams.toString();
        return this.get<PaginatedResponse<Lote>>(queryString ? `?${queryString}` : '');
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
