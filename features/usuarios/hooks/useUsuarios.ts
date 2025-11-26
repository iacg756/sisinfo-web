"use client";

import {useCrud} from "@/hooks/use-crud";
import {Usuario, CreateUsuarioDto, UpdateUsuarioDto} from "@/types";
import {usuariosService} from "@/features/usuarios/services/usuarios.service";
import {useState} from "react";

export function useUsuarios() {
    const {
        items: usuarios,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchUsuarios,
        createItem: createUsuario,
        updateItem: updateUsuario,
        deleteItem: deleteUsuario,
        clearError,
    } = useCrud<Usuario, CreateUsuarioDto, UpdateUsuarioDto>({
        getAll: usuariosService.getAllUsuarios.bind(usuariosService),
        create: usuariosService.createUsuario.bind(usuariosService),
        update: usuariosService.updateUsuario.bind(usuariosService),
        delete: usuariosService.deleteUsuario.bind(usuariosService),
    }, "usuarios");

    const [repartidores, setRepartidores] = useState<Usuario[]>([]);

    const fetchRepartidores = async () => {
        try {
            const response = await usuariosService.getRepartidores();
            setRepartidores(response.data);
        } catch (e) {
            console.error(e);
        }
    }

    return {
        usuarios,
        paginationMeta,
        loading,
        error,
        fetchUsuarios,
        createUsuario,
        updateUsuario,
        deleteUsuario,
        clearError,
        repartidores,
        fetchRepartidores,
    };
}
