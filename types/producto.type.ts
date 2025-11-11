import { Categoria } from './categoria.type';

export interface Producto {
  id: number;
  sku: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  foto_url?: string;
  estado_disponibilidad: 'disponible' | 'agotado';
  categoria: Categoria;
}
