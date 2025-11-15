import { CreateVentaPosDto, Venta_POS } from "@/types";
import { BaseService } from "@/services/api/base.service";

class VentasPosService extends BaseService {
    constructor() {
        super("/ventas-pos");
    }

    async createVenta(data: CreateVentaPosDto): Promise<Venta_POS> {
        return this.post<Venta_POS>("", data);
    }
}

export const ventasPosService = new VentasPosService();
