import { Usuario } from './usuario.type';
import { Detalle_Venta_POS } from './detalle_venta_pos.type';

export interface Venta_POS {
  id: number;
  vendedor: Usuario;
  total: number;
  creadoEn: Date;
  detalles?: Detalle_Venta_POS[];
  estado?: 'completado' | 'cancelado';
}
