import { Pedido } from './pedido.type';

export interface Calificacion {
  id: number;
  puntaje: number;
  comentario?: string;
  creadoEn: Date;
  pedido: Pedido;
}
