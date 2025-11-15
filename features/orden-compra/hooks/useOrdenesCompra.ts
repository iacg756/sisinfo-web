"use client";

import {useCrud} from "@/hooks/use-crud";
import {Orden_Compra, CreateOrdenCompraDto, UpdateOrdenCompraDto} from "@/types";
import {ordenCompraService} from "@/features/orden-compra/services/orden-compra.service";

export function useOrdenesCompra() {
    const {
        items: ordenesCompra,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchOrdenesCompra,
        createItem: createOrdenCompra,
        updateItem: updateOrdenCompra,
        deleteItem: deleteOrdenCompra,
        clearError,
    } = useCrud<Orden_Compra, CreateOrdenCompraDto, UpdateOrdenCompraDto>({
        getAll: ordenCompraService.getAllOrdenesCompra.bind(ordenCompraService),
        create: ordenCompraService.createOrdenCompra.bind(ordenCompraService),
        update: ordenCompraService.updateOrdenCompra.bind(ordenCompraService),
        delete: ordenCompraService.deleteOrdenCompra.bind(ordenCompraService),
    }, "ordenes-compra");

    return {
        ordenesCompra,
        paginationMeta,
        loading,
        error,
        fetchOrdenesCompra,
        createOrdenCompra,
        updateOrdenCompra,
        deleteOrdenCompra,
        clearError,
    };
}
