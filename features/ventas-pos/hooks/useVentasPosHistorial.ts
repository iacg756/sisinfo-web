"use client";

import { useMemo } from "react";
import { useCrud } from "@/hooks/use-crud";
import { Venta_POS, CreateVentaPosDto, UpdateVentaPosDto } from "@/types";
import { ventasPosService } from "@/features/ventas-pos/services/ventas.service";

export function useVentasPosHistorial() {
    const service = useMemo(() => ({
        getAll: ventasPosService.getAllVentasPos.bind(ventasPosService),
        create: ventasPosService.createVenta.bind(ventasPosService),
        update: ventasPosService.updateVenta.bind(ventasPosService),
        delete: ventasPosService.deleteVenta.bind(ventasPosService),
    }), []);

    const {
        items: ventas,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchVentas,
        clearError,
    } = useCrud<Venta_POS, CreateVentaPosDto, UpdateVentaPosDto>(service, "ventas-pos");

    return {
        ventas,
        paginationMeta,
        loading,
        error,
        fetchVentas,
        clearError,
    };
}
