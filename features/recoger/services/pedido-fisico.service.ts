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
        direccion: 'Av. Siempre Viva 123',
        rol: { id: 2, nombre: 'cliente' },
        creadoEn: new Date(),
      },
      zona: { id: 1, nombre: 'Zona Central', costo_envio: 10 },
      direccionEnvio: data.direccion_envio || 'Av. Siempre Viva 123',
      costoEnvioCalculado: data.costo_envio_calculado || 0,
      total: data.total,
      estado: 'pendiente',
      tipoEntrega: data.tipo_entrega,
      metodoPago: data.metodo_pago,
      fechaEntregaProgramada: data.fecha_entrega_programada ? new Date(data.fecha_entrega_programada) : undefined,
      creadoEn: new Date(),
      cupon: data.cupon_codigo ? { id: 1, codigo: data.cupon_codigo, valor: 10, es_porcentaje: false, fecha_vencimiento: new Date() } : undefined,
    };

    return Promise.resolve(pedidoSimulado);
  }

  async getPedidoByCliente(): Promise<Pedido | null> {
    // No hay endpoint para obtener pedido actual
    return null;
  }


}

export const pedidoFisicoService = new PedidoFisicoService();