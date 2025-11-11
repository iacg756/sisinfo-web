import {Producto} from './producto.type';

export interface Lote {
    id: number;
    producto: Producto;
    fechaIngreso: Date;
    fechaVencimiento?: Date;
    cantidad: number;
    codigoLote: string;
}
