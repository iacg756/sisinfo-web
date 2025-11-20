export interface CreateProductoDto {
  nombre: string;
  codigo: string;
  descripcion: string;
  precio: number;
  categoriaId: number;
  proveedorId: number;
  estado_disponibilidad: string;
  stock: number;
  umbral_minimo: number;
  foto_url?: string;
}

