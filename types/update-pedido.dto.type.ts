export interface UpdatePedidoDto {
  repartidorId?: number;
  estado?: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
}
