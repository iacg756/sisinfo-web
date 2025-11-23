import { BaseService } from '@/services/api/base.service';
import type { Pedido, CreatePedidoDto } from '@/types';

class PedidoFisicoService extends BaseService {
  constructor() {
    super('/pedidos'); // Volvemos al endpoint original
  }

  async createPedido(data: CreatePedidoDto): Promise<Pedido> {
    // Validar programación si el total es mayor a 500 Bs
    if (data.total > 500 && !data.fecha_entrega_programada) {
      throw new Error('Para pedidos mayores a 500 Bs, debe programar una fecha de entrega');
    }

    // Validar que la fecha no exceda una semana
    if (data.fecha_entrega_programada) {
      const fechaProgramada = new Date(data.fecha_entrega_programada);
      const fechaMaxima = new Date();
      fechaMaxima.setDate(fechaMaxima.getDate() + 7);
      
      if (fechaProgramada > fechaMaxima) {
        throw new Error('La fecha de programación no puede superar los 7 días');
      }

      if (fechaProgramada < new Date()) {
        throw new Error('La fecha de programación no puede ser en el pasado');
      }
    }

    // Llamada real al backend
    try {
      const created = await this.post<Pedido, CreatePedidoDto>(`/`, data);
      return created;
    } catch (err) {
      // Re-lanzar para que el hook/llamador lo maneje y muestre toasts/errores
      throw err;
    }
  }

  async getPedidoByCliente(): Promise<Pedido | null> {
    // No hay endpoint para obtener pedido actual
    return null;
  }
}

export const pedidoFisicoService = new PedidoFisicoService();