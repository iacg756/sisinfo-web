"use client";

import {useCallback, useState} from "react";
import {Categoria, CreateCategoriaDto, UpdateCategoriaDto} from "@/types";
import {categoriasService} from "@/features/admin/categorias/services/categorias.service";

export function useCategorias() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCategorias = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await categoriasService.getAllCategorias();
            setCategorias(data);
        } catch (err) {
            setError("Error al cargar las categorías");
            console.error("Error fetching categories:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const searchCategorias = async (searchTerm: string) => {
        if (!searchTerm.trim()) {
            await fetchCategorias();
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const data = await categoriasService.searchCategorias(searchTerm);
            setCategorias(data);
        } catch (err) {
            setError("Error al buscar categorías");
            console.error("Error searching categories:", err);
        } finally {
            setLoading(false);
        }
    };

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
            await fetchCategorias();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al crear la categoría");
            console.error("Error creating category:", err);
            throw err; // Re-throw to allow components to handle UI state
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
            await fetchCategorias();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al actualizar la categoría");
            console.error("Error updating category:", err);
            throw err; // Re-throw
        } finally {
            setLoading(false);
        }
    };

    const deleteCategoria = async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await categoriasService.deleteCategoria(id);
            await fetchCategorias();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al eliminar la categoría");
            console.error("Error deleting category:", err);
            throw err; // Re-throw
        } finally {
            setLoading(false);
        }
    };

    const clearError = () => {
        setError(null);
    }

    return {
        categorias,
        loading,
        error,
        fetchCategorias,
        searchCategorias,
        createCategoria,
        updateCategoria,
        deleteCategoria,
        clearError
    };
}
