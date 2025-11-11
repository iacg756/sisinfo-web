import { Pedido } from './pedido.type';
import { Venta_POS } from './venta_pos.type';

export interface Devolucion {
  id: number;
  pedido?: Pedido;
  ventaPos?: Venta_POS;
  motivo?: string;
  estadoStockDevuelto: 'buen_estado' | 'roto' | 'vencido';
  estado: 'pendiente' | 'aprobado' | 'rechazado';
  fecha: Date;
}
