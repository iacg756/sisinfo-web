"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Producto, CreateProductoDto, UpdateProductoDto } from "@/types";
import { useProductos } from "@/features/admin/productos/hooks/useProductos";
import { useCategorias } from "@/features/admin/categorias/hooks/useCategorias";
import { getColumns } from "@/features/admin/productos/components/ProductosTable/ProductosTableColumns";
import { ProductosTable } from "@/features/admin/productos/components/ProductosTable/ProductosTable";
import { EditProductoDialog } from "@/features/admin/productos/components/EditProductoDialog";
import { DeleteProductoDialog } from "@/features/admin/productos/components/DeleteProductoDialog";
import { CreateProductoDialog } from "@/features/admin/productos/components/CreateProductoDialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function ProductosManagementPage() {
    const {
        productos,
        loading: productosLoading,
        error: productosError,
        fetchProductos,
        createProducto,
        updateProducto,
        deleteProducto,
        clearError: productosClearError,
    } = useProductos();

    const {
        categorias,
        fetchCategorias,
    } = useCategorias();

    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [editingProducto, setEditingProducto] = useState<Producto | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingProducto, setDeletingProducto] = useState<Producto | null>(null);

    useEffect(() => {
        fetchProductos();
        fetchCategorias();
    }, [fetchProductos, fetchCategorias]);

    const handleCreate = async (data: CreateProductoDto) => {
        await createProducto(data);
        setIsCreateDialogOpen(false);
    };

    const handleUpdate = async (id: number, data: UpdateProductoDto) => {
        await updateProducto(id, data);
        setIsEditDialogOpen(false);
        setEditingProducto(null);
    };

    const handleDelete = async (id: number) => {
        await deleteProducto(id);
        setIsDeleteDialogOpen(false);
        setDeletingProducto(null);
    };

    const handleEditClick = useCallback((producto: Producto) => {
        setEditingProducto(producto);
        setIsEditDialogOpen(true);
        productosClearError();
    }, [productosClearError]);

    const handleOpenDeleteDialog = useCallback((producto: Producto) => {
        setDeletingProducto(producto);
        setIsDeleteDialogOpen(true);
        productosClearError();
    }, [productosClearError]);

    const columns = useMemo(() => getColumns(handleEditClick, handleOpenDeleteDialog), [handleEditClick, handleOpenDeleteDialog]);

    const categoriaFilterOptions = useMemo(() => {
        return categorias.map(categoria => ({ label: categoria.nombre, value: categoria.nombre }));
    }, [categorias]);

    const disponibilidadFilterOptions = [
        { label: "Disponible", value: "Disponible" },
        { label: "Agotado", value: "Agotado" },
    ];

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Productos</h2>
                    <p className="text-muted-foreground">
                        Administra los productos de la aplicación desde este panel.
                    </p>
                </div>
            </div>

            {productosError && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{productosError}</AlertDescription>
                </Alert>
            )}

            {productosLoading ? (
                <p>Cargando productos...</p>
            ) : (
                <ProductosTable
                    columns={columns}
                    data={productos}
                    categoriaFilterOptions={categoriaFilterOptions}
                    disponibilidadFilterOptions={disponibilidadFilterOptions}
                    handleCreate={() => setIsCreateDialogOpen(true)}
                />
            )}

            <CreateProductoDialog
                open={isCreateDialogOpen}
                onOpenChange={setIsCreateDialogOpen}
                categorias={categorias}
                loading={productosLoading}
                handleCreate={handleCreate}
            />

            <EditProductoDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                producto={editingProducto}
                categorias={categorias}
                loading={productosLoading}
                handleUpdate={handleUpdate}
            />

            <DeleteProductoDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                producto={deletingProducto}
                loading={productosLoading}
                handleDelete={handleDelete}
            />
        </div>
    );
}