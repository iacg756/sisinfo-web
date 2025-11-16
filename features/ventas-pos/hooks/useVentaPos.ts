"use client";

import {useCrud} from "@/hooks/use-crud";
import {Venta_POS, CreateVentaPosDto, UpdateVentaPosDto} from "@/types";
import {ventasPosService} from "@/features/ventas-pos/services/ventas.service";

export function useVentaPos() {
    const {
        items: ventas,
        setItems: setVentas,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchVentas,
        createItem: createVenta,
        updateItem: updateVenta,
        deleteItem: deleteVenta,
        clearError,
    } = useCrud<Venta_POS, CreateVentaPosDto, UpdateVentaPosDto>({
        create: ventasPosService.createVenta.bind(ventasPosService),
        getAll: ventasPosService.getAllVentasPos.bind(ventasPosService),
    }, "ventas");

    return {
        ventas,
        setVentas,
        paginationMeta,
        loading,
        error,
        fetchVentas,
        createVenta,
        updateVenta,
        deleteVenta,
        clearError,
    };
}
