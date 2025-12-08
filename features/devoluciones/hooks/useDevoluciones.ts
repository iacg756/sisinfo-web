"use client";

import { useCrud } from "@/hooks/use-crud";
import { Devolucion, CreateDevolucionDto } from "@/types";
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

    const createDevolucion = async (data: CreateDevolucionDto) => {
        try {
            return await devolucionesService.createDevolucion(data);
        } catch (e) {
            throw e;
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
        createDevolucion,
        clearError,
        getDevolucion,
    };
}
