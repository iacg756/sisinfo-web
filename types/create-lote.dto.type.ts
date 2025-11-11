export interface CreateLoteDto {
    productoId: number;
    fechaVencimiento?: Date;
    cantidad: number;
    codigoLote: string;
}
