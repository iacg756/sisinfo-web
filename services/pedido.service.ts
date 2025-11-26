import api from "@/lib/axios/client";
import { Pedido, CreatePedidoDto, ZonaGeografica } from "@/types";

export const pedidoService = {
    createPedido: async (usuarioId: number, data: CreatePedidoDto): Promise<any> => {
        const response = await api.post(`/pedido/usuario/${usuarioId}`, data);
        return response.data;
    },

    getZonas: async (): Promise<ZonaGeografica[]> => {
        const response = await api.get('/zona-geografica');
        return response.data;
    },

    getPedidosUsuario: async (usuarioId: number): Promise<Pedido[]> => {
        const response = await api.get(`/pedido/usuario/${usuarioId}`);
        return response.data;
    }
};
