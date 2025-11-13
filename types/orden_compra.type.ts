import { Proveedor } from './proveedor.type';
import { Detalle_Orden_Compra } from './detalle_orden_compra.type';

export interface Orden_Compra {
  id: number;
  proveedor: Proveedor;
  detalles?: Detalle_Orden_Compra[];
  fechaCreacion: Date;
  estado: 'pendiente' | 'recibido' | 'cancelado';
}
