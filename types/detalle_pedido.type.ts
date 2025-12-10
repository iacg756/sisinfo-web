import { Pedido } from './pedido.type';
import { Producto } from './producto.type';

export interface Detalle_Pedido {
  producto_id: number;
  nombre: string;
  cantidad: number;
  precio_unitario_congelado: number | string;
  
  // Optional legacy fields or if full entity is returned
  pedidoId?: number;
  pedido?: Pedido;
  producto?: Producto;
  productoId?: number; // legacy camelCase?
}