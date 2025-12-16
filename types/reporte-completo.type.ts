export interface ReporteResumen {
    total_productos: number;
    productos_por_categoria: Record<string, number>;
    total_agotados: number;
    total_stock_bajo: number;
    valor_total_inventario: number;
}

export interface ReporteDetalle {
    id: number;
    codigo: string;
    nombre: string;
    categoria: string;
    proveedor: string;
    precio_unitario: number;
    stock_actual: number;
    umbral_minimo: number;
    valor_stock: number;
    estado: string;
}

export interface ReporteCompleto {
    resumen: ReporteResumen;
    detalle: ReporteDetalle[];
}
