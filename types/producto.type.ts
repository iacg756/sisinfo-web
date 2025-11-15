import { Categoria } from './categoria.type';
import { Proveedor } from './proveedor.type';

export interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  foto_url?: string;
  estado_disponibilidad: 'disponible' | 'agotado';
  categoria: Categoria;
  proveedor: Proveedor;
  stock: number;
  umbral_minimo: number;
}

