import { Usuario } from './usuario.type';
import { Detalle_Carrito } from './detalle_carrito.type';

export interface Carrito_Compra {
  id: number;
  usuario_id: Usuario;
  detalles: Detalle_Carrito[];
}
