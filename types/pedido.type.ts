import { Usuario } from './usuario.type';
import { Zona_Geografica } from './zona_geografica.type';
import { Cupon_Descuento } from './cupon_descuento.type';
import { Detalle_Pedido } from './detalle_pedido.type';

export interface Pedido {
  id: number;
  cliente: Usuario;
  repartidor?: Usuario;
  zona: Zona_Geografica;
  cupon?: Cupon_Descuento;
  detalles?: Detalle_Pedido[];
  direccionEnvio: string;
  costoEnvioCalculado: number;
  total_final: number;
  estado: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
  tipo_entrega: 'domicilio' | 'retiro_tienda';
  metodoPago: 'contra_entrega' | 'pago_local';
  fecha_entrega_programada?: Date;
  creadoEn: Date;
}
