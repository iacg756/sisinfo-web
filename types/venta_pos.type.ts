import { Usuario } from './usuario.type';

export interface Venta_POS {
  id: number;
  vendedor: Usuario;
  total: number;
  creadoEn: Date;
}
