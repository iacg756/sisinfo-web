"use client";

import {useCrud} from "@/hooks/use-crud";
import {Usuario, CreateUsuarioDto, UpdateUsuarioDto} from "@/types";
import {usuariosService} from "@/features/usuarios/services/usuarios.service";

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
    };
}
