export interface UpdateLoteDto {
    producto_id: number;
    fechaVencimiento?: Date;
    cantidad?: number;
    codigoLote?: string;
}
