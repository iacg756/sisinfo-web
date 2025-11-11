import { Rol } from './rol.type';

export interface Usuario {
  id: number;
  ci: string;
  email: string;
  nombre: string;
  telefono?: string;
  direccion?: string;
  rol: Rol;
  creador?: Usuario;
  creadoEn: Date;
}
