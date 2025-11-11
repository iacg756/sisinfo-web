import { Carrito_Compra } from './carrito_compra.type';
import { Producto } from './producto.type';

export interface Detalle_Carrito {
  id: number;
  carrito: Carrito_Compra;
  producto: Producto;
  cantidad: number;
}
