export interface CreatePedidoDto {
  cliente_id?: number;
  tipo_entrega: 'domicilio' | 'retiro_tienda';
  metodo_pago: 'contra_entrega' | 'pago_local';
  zona_id?: number;
  direccion_envio?: string;
  codigo_cupon?: string;
  fecha_entrega_programada?: Date | string;
  total: number;
  costo_envio_calculado?: number;
  cupon_codigo?: string; // Keeping both for compatibility if needed, or better to unify.
}
