import { Venta_POS } from './venta_pos.type';
import { Producto } from './producto.type';

export interface Detalle_Venta_POS {
  ventaPosId: number;
  productoId: number;
  ventaPos: Venta_POS;
  producto: Producto;
  cantidad: number;
  precioUnitarioCongelado: number;
}
