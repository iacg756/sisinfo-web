export interface UpdatePedidoDto {
  tipo_entrega?: 'domicilio' | 'retiro_tienda';
  metodo_pago?: 'contra_entrega' | 'pago_local';
  zona_id?: number;
  direccion_envio?: string;
  notas?: string;
  latitud?: number;
  longitud?: number;
  codigo_cupon?: string;
  fecha_entrega?: Date; // Renamed from fecha_entrega_programada
  cambios?: {
    producto_id: number;
    cantidad: number;
    precio_unitario?: number;
  }[];
  repartidor_id?: number; // Renamed from repartidorId
  estado?: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
}
