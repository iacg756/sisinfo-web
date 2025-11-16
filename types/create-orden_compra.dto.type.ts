import { CreateDetalleOrdenCompraDto } from './create-detalle_orden_compra.dto.type';

export interface CreateOrdenCompraDto {
  proveedor_id: number;
  detalles: CreateDetalleOrdenCompraDto[];
}
