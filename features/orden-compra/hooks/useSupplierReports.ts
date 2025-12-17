import { useEffect, useState } from "react";
import { ordenCompraService } from "../services/orden-compra.service";

export interface ResumenProveedor {
    proveedorId: number;
    proveedorNombre: string;
    totalOrdenes: string;
    ordenesPendientes: string;
    ordenesRecibidas: string;
    totalMontoEstimado: string;
}

export function useSupplierReports() {
    const [data, setData] = useState<ResumenProveedor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await ordenCompraService.obtenerResumenProveedores();
                setData(response);
            } catch (error) {
                console.error("Error fetching supplier summary:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return { data, loading };
}
