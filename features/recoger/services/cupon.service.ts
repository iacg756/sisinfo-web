import { BaseService } from '@/services/api/base.service';
import type { Cupon_Descuento } from '@/types';

class CuponService extends BaseService {
  constructor() {
    super('/cupones');
  }

  // Use backend endpoint POST /cupones/aplicarcupon { codigo, total }
  async aplicarCupon(codigo: string, total: number): Promise<any | null> {
    try {
      return this.post<any, { codigo: string; total: number }>('/aplicarcupon', { codigo, total });
    } catch (err) {
      return null;
    }
  }

  async getByCodigo(codigo: string): Promise<Cupon_Descuento | null> {
    try {
      return this.get<Cupon_Descuento>(`/codigo/${codigo}`);
    } catch (err) {
      return null;
    }
  }
}

export const cuponService = new CuponService();