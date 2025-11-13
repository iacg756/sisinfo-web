"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {
    CreateLoteDto,
    CreateProductoDto,
    Lote,
    Producto, SortOrder,
    UpdateLoteDto,
    UpdateProductoDto
} from "@/types";
import {useProductos} from "@/features/admin/productos/hooks/useProductos";
import {useCategorias} from "@/features/admin/categorias/hooks/useCategorias";
import {useProveedores} from "@/features/admin/proveedores/hooks/useProveedores";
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
import {useDebounce} from "@/hooks/use-debounce";

export default function ProductosManagementPage() {
    // Productos state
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
    const [productosSearchTerm, setProductosSearchTerm] = useState("");
    const debouncedProductosSearchTerm = useDebounce(productosSearchTerm, 500);
    const [productosCurrentPage, setProductosCurrentPage] = useState(1);
    const [productosPageSize, setProductosPageSize] = useState(10);
    const [productosEstadoFilter, setProductosEstadoFilter] = useState<string[]>([]);

    // Categorias state (for dropdowns)
    const {categorias, fetchCategorias} = useCategorias();

    // Proveedores state (for dropdowns)
    const {proveedores, fetchProveedores} = useProveedores();

    // Lotes state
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
    const [lotesSearchTerm, setLotesSearchTerm] = useState("");
    const debouncedLotesSearchTerm = useDebounce(lotesSearchTerm, 500);
    const [lotesCurrentPage, setLotesCurrentPage] = useState(1);
    const [lotesPageSize, setLotesPageSize] = useState(10);
    const [lotesProductoFilter, setLotesProductoFilter] = useState<string[]>([]);


    // Dialogs state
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

    // Data fetching effects
    useEffect(() => {
        fetchCategorias({page: 1, limit: 100}); //TODO Infinite limit option
        fetchProveedores({page: 1, limit: 100}); //TODO Infinite limit option
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const filters: Record<string, string> = {};
        if (productosEstadoFilter.length > 0) {
            filters.estado_disponibilidad = productosEstadoFilter.join(',');
        }

        fetchProductos({
            page: productosCurrentPage,
            limit: productosPageSize,
            search: debouncedProductosSearchTerm,
            searchFields: ["nombre", "codigo", "descripcion"],
            sortField: "nombre",
            sortOrder: SortOrder.ASC,
            filter: Object.keys(filters).length > 0 ? filters : undefined,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedProductosSearchTerm, productosCurrentPage, productosPageSize, productosEstadoFilter]);

    useEffect(() => {
        const filters: Record<string, string> = {};
        if (lotesProductoFilter.length > 0) {
            filters['producto.nombre'] = lotesProductoFilter.join(',');
        }

        fetchLotes({
            page: lotesCurrentPage,
            limit: lotesPageSize,
            search: debouncedLotesSearchTerm,
            searchFields: ["codigoLote", "producto.nombre"],
            sortField: "fechaIngreso",
            sortOrder: SortOrder.DESC,
            filter: Object.keys(filters).length > 0 ? filters : undefined,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedLotesSearchTerm, lotesCurrentPage, lotesPageSize, lotesProductoFilter]);


    // CRUD Handlers
    const handleCreateProducto = async (data: CreateProductoDto) => {
        await createProducto(data);
        setIsCreateProductoDialogOpen(false);
    };

    const handleUpdateProducto = async (id: number, data: UpdateProductoDto) => {
        await updateProducto(id, data);
        setIsEditProductoDialogOpen(false);
        setEditingProducto(null);
        await fetchLotes();
    };

    const handleDeleteProducto = async (id: number) => {
        await deleteProducto(id);
        setIsDeleteProductoDialogOpen(false);
        setDeletingProducto(null);
    };

    const handleCreateLote = async (data: CreateLoteDto) => {
        await createLote(data);
        setIsCreateLoteDialogOpen(false);
        await fetchProductos();
    };

    const handleUpdateLote = async (id: number, data: UpdateLoteDto) => {
        await updateLote(id, data);
        setIsEditLoteDialogOpen(false);
        setEditingLote(null);
        await fetchProductos();
    };

    const handleDeleteLote = async (id: number) => {
        await deleteLote(id);
        setIsDeleteLoteDialogOpen(false);
        setDeletingLote(null);
        await fetchProductos();
    };


    // Page change handlers
    const handleProductosPageChange = (page: number) => setProductosCurrentPage(page);
    const handleLotesPageChange = (page: number) => setLotesCurrentPage(page);

    const handleProductosPageSizeChange = (pageSize: number) => {
        setProductosPageSize(pageSize);
        setProductosCurrentPage(1);
    };
    const handleLotesPageSizeChange = (pageSize: number) => {
        setLotesPageSize(pageSize);
        setLotesCurrentPage(1);
    };

    // Search handlers
    const handleProductosSearchChange = (value: string) => {
        setProductosSearchTerm(value);
        setProductosCurrentPage(1);
    };
    const handleLotesSearchChange = (value: string) => {
        setLotesSearchTerm(value);
        setLotesCurrentPage(1);
    };


    // Click handlers for table rows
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


    // Columns memoization
    const productoColumns = useMemo(() => getProductoColumns(handleEditProductoClick, handleOpenDeleteProductoDialog), [handleEditProductoClick, handleOpenDeleteProductoDialog]);
    const loteColumns = useMemo(() => getLoteColumns(handleEditLoteClick, handleOpenDeleteLoteDialog), [handleEditLoteClick, handleOpenDeleteLoteDialog]);


    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            {/* Productos Section */}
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

            <DataTable
                columns={productoColumns}
                data={productos}
                paginationMeta={productosPaginationMeta}
                handleCreate={() => setIsCreateProductoDialogOpen(true)}
                onPageChange={handleProductosPageChange}
                onPageSizeChange={handleProductosPageSizeChange}
                onSearchChange={handleProductosSearchChange}
                searchTerm={productosSearchTerm}
                Toolbar={ProductosTableToolbar}
                toolbarProps={{
                    estadoFilter: productosEstadoFilter,
                    onEstadoFilterChange: setProductosEstadoFilter,
                }}
            />

            {/* Lotes Section */}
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

            <DataTable
                columns={loteColumns}
                data={lotes}
                paginationMeta={lotesPaginationMeta}
                handleCreate={() => setIsCreateLoteDialogOpen(true)}
                onPageChange={handleLotesPageChange}
                onPageSizeChange={handleLotesPageSizeChange}
                onSearchChange={handleLotesSearchChange}
                searchTerm={lotesSearchTerm}
                Toolbar={LotesTableToolbar}
                toolbarProps={{
                    productos: productos,
                    productoFilter: lotesProductoFilter,
                    onProductoFilterChange: setLotesProductoFilter,
                }}
            />

            {/* Dialogs */}
            <CreateProductoDialog
                open={isCreateProductoDialogOpen}
                onOpenChange={setIsCreateProductoDialogOpen}
                categorias={categorias}
                proveedores={proveedores}
                loading={productosLoading}
                handleCreate={handleCreateProducto}
            />
            <EditProductoDialog
                open={isEditProductoDialogOpen}
                onOpenChange={setIsEditProductoDialogOpen}
                producto={editingProducto}
                categorias={categorias}
                proveedores={proveedores}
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