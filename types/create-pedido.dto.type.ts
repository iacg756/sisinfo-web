export interface CreatePedidoDto {
  cliente_id: number;
  tipo_entrega: 'retiro_tienda' | 'domicilio';
  metodo_pago: 'contra_entrega' | 'pago_local';
  total: number;
  fecha_entrega_programada?: string;
  direccion_envio?: string;
  costo_envio_calculado?: number;
  cupon_codigo?: string;
}
