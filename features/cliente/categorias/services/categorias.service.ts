import { BaseService } from "@/services/api/base.service";
import { Categoria } from "@/types";

class CategoriasService extends BaseService {
  constructor() {
    super("/categoria");
  }

  async getAllCategorias(): Promise<Categoria[]> {
    return this.get<Categoria[]>("/");
  }
}

export const categoriasService = new CategoriasService();
