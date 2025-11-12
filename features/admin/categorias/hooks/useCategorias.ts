"use client";

import {useCallback, useState} from "react";
import {Categoria, CreateCategoriaDto, UpdateCategoriaDto, PaginationMeta, PaginationQueryDto} from "@/types";
import {categoriasService} from "@/features/admin/categorias/services/categorias.service";

export function useCategorias() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta>({
        totalItems: 0,
        itemCount: 0,
        itemsPerPage: 10,
        totalPages: 0,
        currentPage: 1,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCategorias = useCallback(async (params?: PaginationQueryDto) => {
        setLoading(true);
        setError(null);
        try {
            const response = await categoriasService.getAllCategorias(params);
            setCategorias(response.data);
            setPaginationMeta(response.meta);
        } catch (err) {
            setError("Error al cargar las categorías");
            console.error("Error fetching categories:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createCategoria = async (data: CreateCategoriaDto) => {
        const {nombre: name, descripcion: description} = data;
        if (!name.trim() || !description.trim()) {
            setError("El nombre y la descripción no pueden estar vacíos");
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await categoriasService.createCategoria({nombre: name, descripcion: description});
            await fetchCategorias({page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage});
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al crear la categoría");
            console.error("Error creating category:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const updateCategoria = async (id: number, data: UpdateCategoriaDto) => {
        const {nombre: name, descripcion: description} = data;
        if (!name?.trim() && !description?.trim()) {
            setError("El nombre o la descripción no puede");
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await categoriasService.updateCategoria(id, {nombre: name, descripcion: description});
            await fetchCategorias({page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage});
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al actualizar la categoría");
            console.error("Error updating category:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const deleteCategoria = async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await categoriasService.deleteCategoria(id);
            await fetchCategorias({page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage});
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al eliminar la categoría");
            console.error("Error deleting category:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const clearError = () => {
        setError(null);
    }

    return {
        categorias,
        paginationMeta,
        loading,
        error,
        fetchCategorias,
        createCategoria,
        updateCategoria,
        deleteCategoria,
        clearError
    };
}
