import {CreateVentaPosDto, PaginatedResponse, PaginationQueryDto, Venta_POS} from "@/types";
import {BaseService} from "@/services/api/base.service";

class Venta_Pos {
}

class VentasPosService extends BaseService {
    constructor() {
        super("/venta_pos");
    }

    async createVenta(data: CreateVentaPosDto): Promise<Venta_POS> {
        return this.post<Venta_POS>("", data);
    }

    async getAllVentasPos(params?: PaginationQueryDto): Promise<PaginatedResponse<Venta_Pos>> {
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
        return this.get<PaginatedResponse<Venta_Pos>>(queryString ? `?${queryString}` : '');
    }

}

export const ventasPosService = new VentasPosService();
