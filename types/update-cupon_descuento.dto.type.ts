export interface UpdateCuponDescuentoDto {
  codigo?: string;
  valor?: number;
  es_porcentaje?: boolean;
  fecha_vencimiento?: Date;
  usos_disponibles?: number;
}
