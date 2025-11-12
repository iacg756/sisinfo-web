"use client";

import {useCallback, useState} from "react";
import {Producto, CreateProductoDto, UpdateProductoDto, PaginationMeta, PaginationQueryDto} from "@/types";
import {productosService} from "@/features/admin/productos/services/productos.service";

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

    const fetchProductos = useCallback(async (params?: PaginationQueryDto) => {
        setLoading(true);
        setError(null);
        try {
            const response = await productosService.getAllProductos(params);
            setProductos(response.data);
            setPaginationMeta(response.meta);
        } catch (err) {
            setError("Error al cargar los productos");
            console.error("Error fetching productos:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createProducto = async (data: CreateProductoDto) => {
        setLoading(true);
        setError(null);
        try {
            await productosService.createProducto(data);
            await fetchProductos({page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage});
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
            await fetchProductos({page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage});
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
            await fetchProductos({page: paginationMeta.currentPage, limit: paginationMeta.itemsPerPage});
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
        createProducto,
        updateProducto,
        deleteProducto,
        clearError,
    };
}
