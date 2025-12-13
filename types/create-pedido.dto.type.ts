export interface CreatePedidoDto {
  cliente_id?: number;
  tipo_entrega: 'domicilio' | 'retiro_tienda';
  metodo_pago: 'contra_entrega' | 'pago_local';
  zona_id?: number;
  direccion_envio?: string;
  notas?: string;
  latitud?: number;
  longitud?: number;
  codigo_cupon?: string;
  fecha_entrega?: Date | string; // Renamed from fecha_entrega_programada

  // Fields not in backend DTO but maybe used by frontend logic before sending?
  // If backend DTO strictly validates, these might be stripped or cause error.
  // I will comment them out or remove them if I'm sure.
  // costo_envio_calculado?: number; 
  // cliente_id?: number; // Usually passed as param, not in body
}
