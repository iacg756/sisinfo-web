export interface CreateDevolucionDto {
  venta_pos_id?: number;
  pedido_id?: number;
  motivo: string;
  estadoStockDevuelto: 'buen_estado' | 'roto' | 'vencido';
}
