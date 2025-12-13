import { Pedido } from './pedido.type';
import { Producto } from './producto.type';

export interface Detalle_Pedido {
  pedidoId: number;
  productoId: number;
  cantidad: number;
  precio_unitario_congelado: number | string;

  // Relations
  pedido?: Pedido;
  producto?: Producto;

  // Legacy/Convenience fields (check if actually used)
  nombre?: string; // Often joined from product
}