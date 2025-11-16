import { Orden_Compra } from './orden_compra.type';
import { Producto } from './producto.type';

export interface Detalle_Orden_Compra {
  id: number;
  ordenCompra: Orden_Compra;
  producto: Producto;
  cantidadSolicitada: number;
}
