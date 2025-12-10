import { DetallePedidoDto } from './detalle-venta-pos.dto.type'; // Assuming generic name or create one

export interface UpdatePedidoDto {
  tipo_entrega?: 'domicilio' | 'retiro_tienda';
  metodo_pago?: 'contra_entrega' | 'pago_local';
  zona_id?: number;
  direccion_envio?: string;
  notas?: string;
  latitud?: number;
  longitud?: number;
  codigo_cupon?: string;
  fecha_entrega_programada?: Date;
  cambios?: {
    producto_id: number;
    cantidad: number;
    precio_unitario?: number;
  }[];
  repartidorId?: number;
  estado?: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
}
