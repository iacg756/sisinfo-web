"use client";

import {useCrud} from "@/hooks/use-crud";
import {Producto, CreateProductoDto, UpdateProductoDto} from "@/types";
import {productosService} from "@/features/productos/services/productos.service";

export function useProductos() {
    const {
        items: productos,
        setItems: setProductos, // Get setItems from useCrud
        paginationMeta,
        loading,
        error,
        fetchItems: fetchProductos,
        createItem: createProducto,
        updateItem: updateProducto,
        deleteItem: deleteProducto,
        clearError,
    } = useCrud<Producto, CreateProductoDto, UpdateProductoDto>({
        getAll: productosService.getAllProductos.bind(productosService),
        create: productosService.createProducto.bind(productosService),
        update: productosService.updateProducto.bind(productosService),
        delete: productosService.deleteProducto.bind(productosService),
    }, "productos");

    return {
        productos,
        setProductos, // Expose setProductos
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
