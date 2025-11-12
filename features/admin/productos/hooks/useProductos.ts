"use client";

import { useCallback, useState } from "react";
import { Producto, CreateProductoDto, UpdateProductoDto, PaginationMeta } from "@/types";
import { productosService } from "@/features/admin/productos/services/productos.service";

export function useProductos() {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta>({
        totalItems: 0,
        itemCount: 0,
        itemsPerPage: 10,
        totalPages: 0,
        currentPage: 1,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProductos = useCallback(async (page: number = 1, limit: number = 10) => {
        setLoading(true);
        setError(null);
        try {
            const response = await productosService.getAllProductos(page, limit);
            setProductos(response.data);
            setPaginationMeta(response.meta);
        } catch (err) {
            setError("Error al cargar los productos");
            console.error("Error fetching productos:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const searchProductos = async (searchTerm: string) => {
        if (!searchTerm.trim()) {
            await fetchProductos(paginationMeta.currentPage, paginationMeta.itemsPerPage);
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const data = await productosService.searchProductos(searchTerm);
            setProductos(data);
            setPaginationMeta({
                totalItems: data.length,
                itemCount: data.length,
                itemsPerPage: data.length,
                totalPages: 1,
                currentPage: 1,
            });
        } catch (err) {
            setError("Error al buscar productos");
            console.error("Error searching productos:", err);
        } finally {
            setLoading(false);
        }
    };

    const createProducto = async (data: CreateProductoDto) => {
        setLoading(true);
        setError(null);
        try {
            await productosService.createProducto(data);
            await fetchProductos(paginationMeta.currentPage, paginationMeta.itemsPerPage);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al crear el producto");
            console.error("Error creating producto:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const updateProducto = async (id: number, data: UpdateProductoDto) => {
        setLoading(true);
        setError(null);
        try {
            await productosService.updateProducto(id, data);
            await fetchProductos(paginationMeta.currentPage, paginationMeta.itemsPerPage);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al actualizar el producto");
            console.error("Error updating producto:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const deleteProducto = async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await productosService.deleteProducto(id);
            await fetchProductos(paginationMeta.currentPage, paginationMeta.itemsPerPage);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al eliminar el producto");
            console.error("Error deleting producto:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const clearError = () => {
        setError(null);
    };

    return {
        productos,
        paginationMeta,
        loading,
        error,
        fetchProductos,
        searchProductos,
        createProducto,
        updateProducto,
        deleteProducto,
        clearError,
    };
}
