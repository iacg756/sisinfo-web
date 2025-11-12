import { BaseService } from "@/services/api/base.service";
import { Producto } from "@/types";

class ProductosClienteService extends BaseService {
    constructor() {
        super("/producto");
    }

    async getProductos(): Promise<Producto[]> {
        return this.get<Producto[]>("/");
    }
}

export const productosClienteService = new ProductosClienteService();
