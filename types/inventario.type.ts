import { Producto } from './producto.type';

export interface Inventario {
  id: number;
  producto: Producto;
  stockActual: number;
  umbralMinimo: number;
}
