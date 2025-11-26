import { BaseService } from "@/services/api/base.service";
import { Cupon_Descuento, CreateCuponDescuentoDto, UpdateCuponDescuentoDto, PaginatedResponse } from "@/types";
import { PaginationQueryDto } from "@/types/pagination-query.dto.type";

class CuponesService extends BaseService {
    constructor() {
        super("/cupones");
    }

    async getAllCupones(params?: PaginationQueryDto): Promise<PaginatedResponse<Cupon_Descuento>> {
        const queryParams = new URLSearchParams();
        if (params) {
            if (params.page) queryParams.append("page", params.page.toString());
            if (params.limit) queryParams.append("limit", params.limit.toString());
            if (params.search) queryParams.append("search", params.search);
            if (params.searchFields) {
                params.searchFields.forEach(field => queryParams.append("searchFields", field));
            }
        }
        return this.get<PaginatedResponse<Cupon_Descuento>>(`?${queryParams.toString()}`);
    }

    async createCupon(data: CreateCuponDescuentoDto): Promise<Cupon_Descuento> {
        return this.post<Cupon_Descuento, CreateCuponDescuentoDto>("", data);
    }

    async updateCupon(id: number, data: UpdateCuponDescuentoDto): Promise<Cupon_Descuento> {
        return this.put<Cupon_Descuento, UpdateCuponDescuentoDto>(`/${id}`, data);
    }

    async deleteCupon(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const cuponesService = new CuponesService();
