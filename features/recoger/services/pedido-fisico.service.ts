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

    console.warn('⚠️  CREACIÓN DE PEDIDO SIMULADA - Endpoint no implementado en backend');

    // Simulación temporal - reemplazar con endpoint real luego
    const pedidoSimulado: Pedido = {
      id: Math.floor(Math.random() * 1000),
      cliente: {
        id: data.cliente_id,
        ci: '1234567',
        email: 'cliente@ejemplo.com', 
        nombre: 'Cliente Demo',
        telefono: '12345678',
        direccion: data.direccion_envio || '',
        rol: { id: 2, nombre: 'cliente' } as any,
        creadoEn: new Date()
      },
      zona: { id: 1, nombre: 'Zona Central' } as any,
      direccionEnvio: data.direccion_envio || '',
      costoEnvioCalculado: data.costo_envio_calculado || 0,
      total: data.total,
      estado: 'pendiente',
      tipoEntrega: data.tipo_entrega,
      metodoPago: data.metodo_pago,
      fechaEntregaProgramada: data.fecha_entrega_programada ? new Date(data.fecha_entrega_programada) : undefined,
      creadoEn: new Date(),
      cupon: data.cupon_codigo ? { id: 1, codigo: data.cupon_codigo } as any : undefined
    };

    return Promise.resolve(pedidoSimulado);
  }

  async getPedidoByCliente(): Promise<Pedido | null> {
    // No hay endpoint para obtener pedido actual
    return null;
  }

  async getHorariosDisponibles(fecha: string): Promise<string[]> {
    // Horarios por defecto
    const horarios = [];
    for (let hora = 8; hora <= 20; hora++) {
      horarios.push(`${hora.toString().padStart(2, '0')}:00`);
    }
    return horarios;
  }
}

export const pedidoFisicoService = new PedidoFisicoService();