"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {CreateLoteDto, CreateProductoDto, Lote, Producto, UpdateLoteDto, UpdateProductoDto} from "@/types";
import {useProductos} from "@/features/admin/productos/hooks/useProductos";
import {useCategorias} from "@/features/admin/categorias/hooks/useCategorias";
import {
    getColumns as getProductoColumns
} from "@/features/admin/productos/components/ProductosTable/ProductosTableColumns";
import {EditProductoDialog} from "@/features/admin/productos/components/EditProductoDialog";
import {DeleteProductoDialog} from "@/features/admin/productos/components/DeleteProductoDialog";
import {CreateProductoDialog} from "@/features/admin/productos/components/CreateProductoDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";
import {useLotes} from "@/features/admin/lotes/hooks/useLotes";
import {getColumns as getLoteColumns} from "@/features/admin/lotes/components/LotesTable/LotesTableColumns";
import {CreateLoteDialog} from "@/features/admin/lotes/components/CreateLoteDialog";
import {EditLoteDialog} from "@/features/admin/lotes/components/EditLoteDialog";
import {DeleteLoteDialog} from "@/features/admin/lotes/components/DeleteLoteDialog";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {ProductosTableToolbar} from "@/features/admin/productos/components/ProductosTable/ProductosTableToolbar";
import {LotesTableToolbar} from "@/features/admin/lotes/components/LotesTable/LotesTableToolbar";

export default function ProductosManagementPage() {
    const {
        productos,
        paginationMeta: productosPaginationMeta,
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

    const {
        lotes,
        paginationMeta: lotesPaginationMeta,
        loading: lotesLoading,
        error: lotesError,
        fetchLotes,
        createLote,
        updateLote,
        deleteLote,
        clearError: lotesClearError,
    } = useLotes();

    const [isCreateProductoDialogOpen, setIsCreateProductoDialogOpen] = useState(false);
    const [isEditProductoDialogOpen, setIsEditProductoDialogOpen] = useState(false);
    const [editingProducto, setEditingProducto] = useState<Producto | null>(null);
    const [isDeleteProductoDialogOpen, setIsDeleteProductoDialogOpen] = useState(false);
    const [deletingProducto, setDeletingProducto] = useState<Producto | null>(null);

    const [isCreateLoteDialogOpen, setIsCreateLoteDialogOpen] = useState(false);
    const [isEditLoteDialogOpen, setIsEditLoteDialogOpen] = useState(false);
    const [editingLote, setEditingLote] = useState<Lote | null>(null);
    const [isDeleteLoteDialogOpen, setIsDeleteLoteDialogOpen] = useState(false);
    const [deletingLote, setDeletingLote] = useState<Lote | null>(null);

    useEffect(() => {
        fetchProductos();
        fetchCategorias({page: 1, limit: 100}); //TODO Infinite limit option
        fetchLotes();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleCreateProducto = async (data: CreateProductoDto) => {
        await createProducto(data);
        setIsCreateProductoDialogOpen(false);
    };

    const handleUpdateProducto = async (id: number, data: UpdateProductoDto) => {
        await updateProducto(id, data);
        setIsEditProductoDialogOpen(false);
        setEditingProducto(null);
        fetchLotes()
    };

    const handleDeleteProducto = async (id: number) => {
        await deleteProducto(id);
        setIsDeleteProductoDialogOpen(false);
        setDeletingProducto(null);
    };

    const handleProductosPageChange = (page: number) => {
        fetchProductos({page, limit: productosPaginationMeta.itemsPerPage});
    };

    const handleProductosPageSizeChange = (pageSize: number) => {
        fetchProductos({page: 1, limit: pageSize});
    };

    const handleLotesPageChange = (page: number) => {
        fetchLotes({page, limit: lotesPaginationMeta.itemsPerPage});
    };

    const handleLotesPageSizeChange = (pageSize: number) => {
        fetchLotes({page: 1, limit: pageSize});
    };


    const handleEditProductoClick = useCallback((producto: Producto) => {
        setEditingProducto(producto);
        setIsEditProductoDialogOpen(true);
        productosClearError();
    }, [productosClearError]);

    const handleOpenDeleteProductoDialog = useCallback((producto: Producto) => {
        setDeletingProducto(producto);
        setIsDeleteProductoDialogOpen(true);
        productosClearError();
    }, [productosClearError]);

    const productoColumns = useMemo(() => getProductoColumns(handleEditProductoClick, handleOpenDeleteProductoDialog), [handleEditProductoClick, handleOpenDeleteProductoDialog]);

    const handleCreateLote = async (data: CreateLoteDto) => {
        await createLote(data);
        setIsCreateLoteDialogOpen(false);
        fetchProductos();
    };

    const handleUpdateLote = async (id: number, data: UpdateLoteDto) => {
        await updateLote(id, data);
        setIsEditLoteDialogOpen(false);
        setEditingLote(null);
        fetchProductos();
    };

    const handleDeleteLote = async (id: number) => {
        await deleteLote(id);
        setIsDeleteLoteDialogOpen(false);
        setDeletingLote(null);
        fetchProductos();
    };

    const handleEditLoteClick = useCallback((lote: Lote) => {
        setEditingLote(lote);
        setIsEditLoteDialogOpen(true);
        lotesClearError();
    }, [lotesClearError]);

    const handleOpenDeleteLoteDialog = useCallback((lote: Lote) => {
        setDeletingLote(lote);
        setIsDeleteLoteDialogOpen(true);
        lotesClearError();
    }, [lotesClearError]);

    const loteColumns = useMemo(() => getLoteColumns(handleEditLoteClick, handleOpenDeleteLoteDialog), [handleEditLoteClick, handleOpenDeleteLoteDialog]);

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
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{productosError}</AlertDescription>
                </Alert>
            )}

            {productosLoading ? (
                <p>Cargando productos...</p>
            ) : (
                <DataTable
                    columns={productoColumns}
                    data={productos}
                    handleCreate={() => setIsCreateProductoDialogOpen(true)}
                    paginationMeta={productosPaginationMeta}
                    onPageChange={handleProductosPageChange}
                    onPageSizeChange={handleProductosPageSizeChange}
                    Toolbar={ProductosTableToolbar}
                />
            )}

            <CreateProductoDialog
                open={isCreateProductoDialogOpen}
                onOpenChange={setIsCreateProductoDialogOpen}
                categorias={categorias}
                loading={productosLoading}
                handleCreate={handleCreateProducto}
            />

            <EditProductoDialog
                open={isEditProductoDialogOpen}
                onOpenChange={setIsEditProductoDialogOpen}
                producto={editingProducto}
                categorias={categorias}
                loading={productosLoading}
                handleUpdate={handleUpdateProducto}
            />

            <DeleteProductoDialog
                open={isDeleteProductoDialogOpen}
                onOpenChange={setIsDeleteProductoDialogOpen}
                producto={deletingProducto}
                loading={productosLoading}
                handleDelete={handleDeleteProducto}
            />

            {/* Lote Management Section */}
            <div className="flex items-center justify-between space-y-2 mt-8">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Lotes</h2>
                    <p className="text-muted-foreground">
                        Administra los lotes de productos desde este panel.
                    </p>
                </div>
            </div>

            {lotesError && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{lotesError}</AlertDescription>
                </Alert>
            )}

            {lotesLoading ? (
                <p>Cargando lotes...</p>
            ) : (
                <DataTable
                    columns={loteColumns}
                    data={lotes}
                    handleCreate={() => setIsCreateLoteDialogOpen(true)}
                    paginationMeta={lotesPaginationMeta}
                    onPageChange={handleLotesPageChange}
                    onPageSizeChange={handleLotesPageSizeChange}
                    Toolbar={LotesTableToolbar}
                />
            )}

            <CreateLoteDialog
                open={isCreateLoteDialogOpen}
                onOpenChange={setIsCreateLoteDialogOpen}
                productos={productos}
                loading={lotesLoading}
                handleCreate={handleCreateLote}
            />

            <EditLoteDialog
                open={isEditLoteDialogOpen}
                onOpenChange={setIsEditLoteDialogOpen}
                lote={editingLote}
                productos={productos}
                loading={lotesLoading}
                handleUpdate={handleUpdateLote}
            />

            <DeleteLoteDialog
                open={isDeleteLoteDialogOpen}
                onOpenChange={setIsDeleteLoteDialogOpen}
                lote={deletingLote}
                loading={lotesLoading}
                handleDelete={handleDeleteLote}
            />
        </div>
    );
}