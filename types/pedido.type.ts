import { Usuario } from './usuario.type';
import { Cupon_Descuento } from './cupon_descuento.type';
import { Detalle_Pedido } from './detalle_pedido.type';

export interface Pedido {
  fecha_entrega_programada?: Date | string;
  id: number;
  direccion_envio: string; // Mapped from 'direccion' column in backend entity, but property name is direccion_envio
  costo_envio: number | string; // Mapped from 'costo_envio_calculado'
  creado_en: Date | string;
  cupon: Cupon_Descuento | null;
  descuento_aplicado?: number; // Not in entity, maybe calculated or legacy? Keeping optional
  detalles: Detalle_Pedido[];
  estado: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
  latitud: number;
  longitud: number;
  metodo_pago: 'contra_entrega' | 'pago_local';
  notas: string; // Mapped from 'direccion_envio' column in backend entity (weird but true)
  tipo_entrega: 'domicilio' | 'retiro_tienda';
  total_con_descuento: number | string;
  total_final: number | string;
  total_original: number | string;
  fecha_entrega?: Date | string;

  // Relations
  cliente?: Usuario;
  repartidor?: Usuario;
  calificacion?: {
    puntaje: number;
    comentario?: string;
  };
}
