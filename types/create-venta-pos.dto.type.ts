import { DetalleVentaPosDto } from './detalle-venta-pos.dto.type';

export interface CreateVentaPosDto {
  vendedor_id: number;
  detalles: DetalleVentaPosDto[];
}
