import { BaseService } from "@/services/api/base.service";
import { Producto } from "@/types";

class ProductosClienteService extends BaseService {
    constructor() {
        super("/producto");
    }

    async getAllProductos(): Promise<Producto[]> {
        return this.get<Producto[]>("/");
    }
}

export const productosClienteService = new ProductosClienteService();
