import { Pedido } from './pedido.type';
import { Producto } from './producto.type';

export interface Detalle_Pedido {
  pedidoId: number;
  productoId: number;
  pedido: Pedido;
  producto: Producto;
  cantidad: number;
  precioUnitarioCongelado: number;
}
