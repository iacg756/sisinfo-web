export interface CreatePedidoDto {
  tipo_entrega: 'domicilio' | 'retiro_tienda';
  metodo_pago: 'contra_entrega' | 'pago_local';
  zona_id?: number;
  direccion_envio?: string;
  codigo_cupon?: string;
  fecha_entrega_programada?: Date;
}
