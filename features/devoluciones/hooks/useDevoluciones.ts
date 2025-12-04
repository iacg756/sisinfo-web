"use client";

import { useCrud } from "@/hooks/use-crud";
import { Devolucion } from "@/types";
import { devolucionesService } from "../services/devoluciones.service";

export function useDevoluciones() {
    const {
        items: devoluciones,
        setItems: setDevoluciones,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchDevoluciones,
        updateItem: updateDevolucion,
        deleteItem: deleteDevolucion,
        clearError,
    } = useCrud<Devolucion, any, Partial<Devolucion>>({
        getAll: devolucionesService.getAllDevoluciones.bind(devolucionesService),
        create: async () => { throw new Error("Create not implemented for Devoluciones via hook"); }, // Devoluciones are created via Pedido/Venta cancellation
        update: devolucionesService.updateDevolucion.bind(devolucionesService),
        delete: devolucionesService.deleteDevolucion.bind(devolucionesService),
    }, "devoluciones");

    const getDevolucion = async (id: number) => {
        try {
            return await devolucionesService.getDevolucionById(id);
        } catch (e) {
            console.error(e);
            return null;
        }
    }

    return {
        devoluciones,
        setDevoluciones,
        paginationMeta,
        loading,
        error,
        fetchDevoluciones,
        updateDevolucion,
        deleteDevolucion,
        clearError,
        getDevolucion,
    };
}
