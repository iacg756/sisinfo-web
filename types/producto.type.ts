import {Categoria} from './categoria.type';

export interface Producto {
    id: number;
    codigo: string;
    nombre: string;
    descripcion?: string;
    precio: number;
    foto_url?: string;
    estado_disponibilidad: 'disponible' | 'agotado';
    categoria: Categoria;
    stock: number;
    umbral_minimo: number;
}
