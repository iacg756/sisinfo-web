export interface ReporteVentasPosResumen {
    total_ventas: number;
    total_ingresos: number;
    ventas_por_estado: Record<string, number>;
    ventas_por_vendedor: Record<string, number>;
    promedio_venta: number;
}

export interface ReporteVentasPosDetalle {
    id: number;
    fecha: Date;
    vendedor: string;
    total: number;
    estado: string;
    cantidad_items: number;
}

export interface ReporteVentasPos {
    resumen: ReporteVentasPosResumen;
    detalle: ReporteVentasPosDetalle[];
}
