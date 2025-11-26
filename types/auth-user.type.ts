export interface AuthUser {
    id: number;
    nombre: string;
    rol_id: number;
    rol: string;
    email: string;
    foto_url?: string;
    telefono?: string;
    direccion?: string;
    ci?: string;
}
