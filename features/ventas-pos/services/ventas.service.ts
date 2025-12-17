import {
    CreateVentaPosDto,
    PaginatedResponse,
    PaginationQueryDto,
    ReporteVentasPos,
    UpdateVentaPosDto,
    Venta_POS
} from "@/types";
import {BaseService} from "@/services/api/base.service";

class VentasPosService extends BaseService {
    constructor() {
        super("/venta_pos");
    }

    async createVenta(data: CreateVentaPosDto): Promise<Venta_POS> {
        return this.post<Venta_POS, CreateVentaPosDto>("", data);
    }

    async getAllVentasPos(params?: PaginationQueryDto): Promise<PaginatedResponse<Venta_POS>> {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.search) queryParams.append('search', params.search);
        if (params?.searchFields) queryParams.append('searchFields', params.searchFields.join(','));
        if (params?.sortField) queryParams.append('sortField', params.sortField);
        if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
        if (params?.filter) {
            for (const [key, value] of Object.entries(params.filter)) {
                if (value) {
                    queryParams.append(key, value.toString());
                }
            }
        }

        const queryString = queryParams.toString();
        return this.get<PaginatedResponse<Venta_POS>>(queryString ? `?${queryString}` : '');
    }

    async updateVenta(id: number, data: UpdateVentaPosDto): Promise<Venta_POS> {
        return this.put<Venta_POS, UpdateVentaPosDto>(`/${id}`, data);
    }

    async deleteVenta(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }

    async getReporteVentas(): Promise<ReporteVentasPos> {
        return this.get<ReporteVentasPos>('/reporte/general');
    }

}

export const ventasPosService = new VentasPosService();
