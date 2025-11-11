import { Orden_Compra } from './orden_compra.type';
import { Producto } from './producto.type';

export interface Detalle_Orden_Compra {
  ordenCompraId: number;
  productoId: number;
  ordenCompra: Orden_Compra;
  producto: Producto;
  cantidadSolicitada: number;
  precioUnitarioAcordado?: number;
}
