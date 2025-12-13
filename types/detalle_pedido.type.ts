import { Pedido } from './pedido.type';
import { Producto } from './producto.type';

export interface Detalle_Pedido {
  pedido_id: number;
  producto_id: number;
  cantidad: number;
  precio_unitario_congelado: number | string;

  pedido?: Pedido;
  producto?: Producto;

  nombre?: string;
}