"use client";

import {useCrud} from "@/hooks/use-crud";
import {Proveedor, CreateProveedorDto, UpdateProveedorDto} from "@/types";
import {proveedoresService} from "@/features/proveedores/services/proveedores.service";

export function useProveedores() {
    const {
        items: proveedores,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchProveedores,
        createItem: createProveedor,
        updateItem: updateProveedor,
        deleteItem: deleteProveedor,
        clearError,
    } = useCrud<Proveedor, CreateProveedorDto, UpdateProveedorDto>({
        getAll: proveedoresService.getAllProveedores.bind(proveedoresService),
        create: proveedoresService.createProveedor.bind(proveedoresService),
        update: proveedoresService.updateProveedor.bind(proveedoresService),
        delete: proveedoresService.deleteProveedor.bind(proveedoresService),
    }, "proveedores");

    return {
        proveedores,
        paginationMeta,
        loading,
        error,
        fetchProveedores,
        createProveedor,
        updateProveedor,
        deleteProveedor,
        clearError,
    };
}
