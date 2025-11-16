"use client";

import {useCrud} from "@/hooks/use-crud";
import {CreateVentaPosDto, UpdateVentaPosDto, Venta_POS} from "@/types";
import {ventasPosService} from "@/features/ventas-pos/services/ventas.service";

export function useVentaPos() {
    const {
        items: ventasPos,
        setItems: setVentasPos,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchVentasPos,
        createItem: createVentaPos,
        updateItem: updateVentaPos,
        deleteItem: deleteVentaPos,
        clearError,
    } = useCrud<Venta_POS, CreateVentaPosDto, UpdateVentaPosDto>({
        getAll: ventasPosService.getAllVentasPos.bind(ventasPosService),
        create: ventasPosService.createVenta.bind(ventasPosService),
        update: ventasPosService.updateVenta.bind(ventasPosService),
        delete: ventasPosService.deleteVenta.bind(ventasPosService),
    }, "ventas-pos");

    return {
        ventasPos,
        setVentasPos,
        paginationMeta,
        loading,
        error,
        fetchVentasPos,
        createVentaPos,
        updateVentaPos,
        deleteVentaPos,
        clearError,
    };
}
