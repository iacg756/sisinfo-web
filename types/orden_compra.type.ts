import { Usuario } from './usuario.type';
import { Proveedor } from './proveedor.type';

export interface Orden_Compra {
  id: number;
  almacen: Usuario;
  proveedor: Proveedor;
  fechaCreacion: Date;
  estado: 'pendiente' | 'recibido' | 'cancelado';
}
