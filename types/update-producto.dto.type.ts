export interface UpdateProductoDto {
    codigo: string;
    nombre: string;
    descripcion?: string;
    precio: number;
    foto_url?: string;
    estado_disponibilidad: 'disponible' | 'agotado';
    categoriaId: number;
    stock: number;
    umbral_minimo: number;
}
