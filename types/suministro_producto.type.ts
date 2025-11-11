import { Producto } from './producto.type';
import { Proveedor } from './proveedor.type';

export interface Suministro_Producto {
  productoId: number;
  proveedorId: number;
  producto: Producto;
  proveedor: Proveedor;
}
