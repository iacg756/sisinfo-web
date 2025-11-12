export interface CreateLoteDto {
    producto_id: number;
    fechaVencimiento?: Date;
    cantidad: number;
    codigoLote: string;
}
