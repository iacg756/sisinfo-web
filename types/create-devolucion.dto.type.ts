export interface CreateDevolucionDto {
  venta_pos_id?: number;
  pedido_id?: number;
  motivo: string;
  estado: 'pendiente' | 'aprobado' | 'rechazado';
  estadoStockDevuelto: 'buen_estado' | 'roto' | 'vencido';
}
