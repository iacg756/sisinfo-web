"use client";

import {useCallback, useState} from "react";
import {Usuario, UpdateUsuarioDto, CreateUsuarioDto, PaginationMeta, PaginationQueryDto} from "@/types";
import {usuariosService} from "@/features/admin/usuarios/services/usuarios.service";

export function useUsuarios() {
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta>({
        totalItems: 0,
        itemCount: 0,
        itemsPerPage: 10,
        totalPages: 0,
        currentPage: 1,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUsuarios = useCallback(async (params?: PaginationQueryDto) => {
        setLoading(true);
        setError(null);
        try {
            const response = await usuariosService.getAllUsuarios(params);
            setUsuarios(response.data);
            setPaginationMeta(response.meta);
        } catch (err) {
            setError("Error al cargar los usuarios");
            console.error("Error fetching users:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createUsuario = async (data: CreateUsuarioDto) => {
        setLoading(true);
        setError(null);
        try {
            await usuariosService.createUsuario(data);
            await fetchUsuarios({ page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al crear el usuario");
            console.error("Error creating user:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const updateUsuario = async (id: number, data: UpdateUsuarioDto) => {
        setLoading(true);
        setError(null);
        try {
            await usuariosService.updateUsuario(id, data);
            await fetchUsuarios({ page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al actualizar el usuario");
            console.error("Error updating user:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const deleteUsuario = async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await usuariosService.deleteUsuario(id);
            await fetchUsuarios({ page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al eliminar el usuario");
            console.error("Error deleting user:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const clearError = () => {
        setError(null);
    }

    return {
        usuarios,
        paginationMeta,
        loading: loading,
        error,
        fetchUsuarios,
        createUsuario,
        updateUsuario,
        deleteUsuario,
        clearError
    };
}
