import { Usuario } from './usuario.type';
import { Cupon_Descuento } from './cupon_descuento.type';
import { Detalle_Pedido } from './detalle_pedido.type';

export interface Pedido {
  id: number;
  cliente: Usuario;
  repartidor?: Usuario;
  cupon?: Cupon_Descuento;
  detalles?: Detalle_Pedido[];

  direccion_envio: string;
  notas?: string;
  latitud?: number;
  longitud?: number;

  costo_envio_calculado: number;
  total_original?: number;
  total_con_descuento?: number;
  total_final: number;

  estado: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
  tipo_entrega: 'domicilio' | 'retiro_tienda';
  metodo_pago: 'contra_entrega' | 'pago_local';
  
  fecha_entrega_programada?: Date;
  creado_en: Date;
}