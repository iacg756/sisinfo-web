import {Producto} from './producto.type';

export interface Lote {
    id: number;
    producto: Producto;
    fechaIngreso: Date;
    fechaVencimiento?: Date;
    cantidad: number;
    esta_vencido: boolean;
    codigoLote: string;
}
