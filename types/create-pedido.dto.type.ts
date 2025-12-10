export interface CreatePedidoDto {
  cliente_id?: number;
  tipo_entrega: 'domicilio' | 'retiro_tienda';
  metodo_pago: 'contra_entrega' | 'pago_local';
  zona_id?: number;
  direccion_envio?: string;
  notas?: string;
  latitud?: number;
  longitud?: number;
  costo_envio_calculado?: number;
  codigo_cupon?: string;
  fecha_entrega_programada?: Date | string;
}
