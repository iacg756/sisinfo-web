"use client";

import {useCrud} from "@/hooks/use-crud";
import {Pedido, CreatePedidoDto, UpdatePedidoDto} from "@/types";
import {pedidosService} from "@/features/pedidos/services/pedidos.service";

export function usePedidos() {
    const {
        items: pedidos,
        setItems: setPedidos,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchPedidos,
        createItem: createPedido,
        updateItem: updatePedido,
        deleteItem: deletePedido,
        clearError,
    } = useCrud<Pedido, CreatePedidoDto, UpdatePedidoDto>({
        getAll: pedidosService.getAllPedidos.bind(pedidosService),
        create: pedidosService.createPedido.bind(pedidosService),
        update: pedidosService.updatePedido.bind(pedidosService),
        delete: pedidosService.deletePedido.bind(pedidosService),
    }, "pedidos");

    const getPedido = async (id: number) => {
        try {
            return await pedidosService.getPedidoById(id);
        } catch (e) {
            console.error(e);
            return null;
        }
    }

    return {
        pedidos,
        setPedidos,
        paginationMeta,
        loading,
        error,
        fetchPedidos,
        createPedido,
        updatePedido,
        deletePedido,
        clearError,
        getPedido,
    };
}
