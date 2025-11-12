export interface UpdateProductoDto {
    nombre: string;
    codigo: string;
    descripcion: string;
    precio: number;
    categoriaId: number;
    estado_disponibilidad: string;
    stock: number;
    umbral_minimo: number;
}
