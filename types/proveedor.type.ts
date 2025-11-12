import { Producto } from './producto.type';

export interface Proveedor {
  id: number;
  nombre: string;
  telefono?: string;
  email?: string;
  direccion?: string;
  productos?: Producto[];
}
