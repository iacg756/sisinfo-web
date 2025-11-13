"use client";

import {useCrud} from "@/hooks/use-crud";
import {Categoria, CreateCategoriaDto, UpdateCategoriaDto} from "@/types";
import {categoriasService} from "@/features/admin/categorias/services/categorias.service";

export function useCategorias() {
    const {
        items: categorias,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchCategorias,
        createItem: createCategoria,
        updateItem: updateCategoria,
        deleteItem: deleteCategoria,
        clearError,
    } = useCrud<Categoria, CreateCategoriaDto, UpdateCategoriaDto>({
        getAll: categoriasService.getAllCategorias.bind(categoriasService),
        create: categoriasService.createCategoria.bind(categoriasService),
        update: categoriasService.updateCategoria.bind(categoriasService),
        delete: categoriasService.deleteCategoria.bind(categoriasService),
    }, "categorías");

    return {
        categorias,
        paginationMeta,
        loading,
        error,
        fetchCategorias,
        createCategoria,
        updateCategoria,
        deleteCategoria,
        clearError,
    };
}
