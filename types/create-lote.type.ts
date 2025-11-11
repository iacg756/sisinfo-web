import {Producto} from './producto.type';

export interface CreateLoteDto {
    producto: Producto;
    fechaVencimiento?: Date;
    cantidad: number;
    codigoLote: string;
}
