export interface CreateUsuarioDto {
  ci: string;
  email: string;
  password: string;
  nombre: string;
  telefono: string;
  direccion: string;
  rolId: number;
  foto_url?: string;
}

