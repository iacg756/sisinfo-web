import { Usuario } from './usuario.type';
import { Cupon_Descuento } from './cupon_descuento.type';
import { Detalle_Pedido } from './detalle_pedido.type';

export interface Pedido {
  fecha_entrega_programada: Date | string; //TODO again diff names
  id: number;
  direccion: string;
  costo_envio: number | string; // API sends string "10.00"
  creado_en: Date | string; // API sends string
  cupon: Cupon_Descuento | null;
  descuento_aplicado: number;
  detalles: Detalle_Pedido[];
  estado: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
  latitud: number | string;
  longitud: number | string;
  metodo_pago: 'contra_entrega' | 'pago_local';
  notas: string;
  tipo_entrega: 'domicilio' | 'retiro_tienda';
  total_con_descuento: number | string;
  total_final: number | string;
  total_original: number | string;
  fecha_entrega: Date | string;

  // Keeping these optional as they might be populated in some endpoints or legacy
  cliente?: Usuario;
  repartidor?: Usuario;
  calificacion?: {
    puntaje: number;
    comentario?: string;
  };
}
