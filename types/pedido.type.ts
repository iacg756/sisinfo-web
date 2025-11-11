import { Usuario } from './usuario.type';
import { Zona_Geografica } from './zona_geografica.type';
import { Cupon_Descuento } from './cupon_descuento.type';

export interface Pedido {
  id: number;
  cliente: Usuario;
  repartidor?: Usuario;
  zona: Zona_Geografica;
  cupon?: Cupon_Descuento;
  direccionEnvio: string;
  costoEnvioCalculado: number;
  total: number;
  estado: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
  tipoEntrega: 'domicilio' | 'retiro_tienda';
  metodoPago: 'contra_entrega' | 'pago_local';
  fechaEntregaProgramada?: Date;
  creadoEn: Date;
}
