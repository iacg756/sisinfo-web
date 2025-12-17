"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
    CreateProductoDto,
    Producto, SortOrder,
    UpdateProductoDto
} from "@/types";
import { useProductos } from "@/features/productos/hooks/useProductos";
import { useCategorias } from "@/features/categorias/hooks/useCategorias";
import { useProveedores } from "@/features/proveedores/hooks/useProveedores";
import {
    getColumns as getProductoColumns
} from "@/features/productos/components/admin/ProductosTable/ProductosTableColumns";
import { DeleteProductoDialog } from "@/features/productos/components/admin/DeleteProductoDialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, PackageCheckIcon, PackageIcon } from "lucide-react";
import { DataTable } from "@/components/shared/DataTable/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import { DataTableServerFacetedFilter } from "@/components/shared/DataTable/DataTableServerFacetedFilter";
import { ProductoFormDialog } from "@/features/productos/components/admin/ProductoFormDialog";
import apiClient from "@/lib/axios/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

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
    const { categorias, fetchCategorias } = useCategorias();

    // Proveedores state (for dropdowns)
    const { proveedores, fetchProveedores } = useProveedores();


    // Dialogs state
    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [editingProducto, setEditingProducto] = useState<Producto | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingProducto, setDeletingProducto] = useState<Producto | null>(null);

    // Manual triggers state
    const [verifyingStock, setVerifyingStock] = useState(false);
    const { toast } = useToast();

    // Data fetching effects
    useEffect(() => {
        fetchCategorias({ page: 1, limit: 100 }); //TODO Infinite limit option
        fetchProveedores({ page: 1, limit: 100 }); //TODO Infinite limit option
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


    // CRUD Handlers
    const handleFormSubmit = async (data: CreateProductoDto | UpdateProductoDto) => {
        if (editingProducto) {
            await updateProducto(editingProducto.id, data as UpdateProductoDto);
        } else {
            await createProducto(data as CreateProductoDto);
        }
        setIsFormDialogOpen(false);
        setEditingProducto(null);
    };

    const handleDeleteProducto = async (id: number) => {
        await deleteProducto(id);
        setIsDeleteDialogOpen(false);
        setDeletingProducto(null);
    };


    // Page change handlers
    const handleProductosPageChange = (page: number) => setProductosCurrentPage(page);

    const handleProductosPageSizeChange = (pageSize: number) => {
        setProductosPageSize(pageSize);
        setProductosCurrentPage(1);
    };

    // Search handlers
    const handleProductosSearchChange = (value: string) => {
        setProductosSearchTerm(value);
        setProductosCurrentPage(1);
    };


    // Click handlers for table rows
    const handleEditProductoClick = useCallback((producto: Producto) => {
        setEditingProducto(producto);
        setIsFormDialogOpen(true);
        productosClearError();
    }, [productosClearError]);

    const handleCreateProductoClick = () => {
        setEditingProducto(null);
        setIsFormDialogOpen(true);
    }

    const handleOpenDeleteProductoDialog = useCallback((producto: Producto) => {
        setDeletingProducto(producto);
        setIsDeleteDialogOpen(true);
        productosClearError();
    }, [productosClearError]);

    // Manual triggers handlers
    const handleVerificarStock = async () => {
        try {
            setVerifyingStock(true);
            await apiClient.put('/producto/verificar-stock');
            toast({
                title: "Stock verificado",
                description: "El proceso de verificación de stock se ha iniciado correctamente.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo verificar el stock.",
                variant: "destructive",
            });
        } finally {
            setVerifyingStock(false);
        }
    };


    // Columns memoization
    const productoColumns = useMemo(() => getProductoColumns(handleEditProductoClick, handleOpenDeleteProductoDialog), [handleEditProductoClick, handleOpenDeleteProductoDialog]);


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
                <div className="flex items-center space-x-2">
                    <Button onClick={handleVerificarStock} disabled={verifyingStock} variant="outline">
                        {verifyingStock ? "Verificando..." : "Verificar Stock"}
                    </Button>
                </div>
            </div>

            {productosError && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{productosError}</AlertDescription>
                </Alert>
            )}

            <DataTable
                columns={productoColumns}
                data={productos}
                paginationMeta={productosPaginationMeta}
                handleCreate={handleCreateProductoClick}
                onPageChange={handleProductosPageChange}
                onPageSizeChange={handleProductosPageSizeChange}
                onSearchChange={handleProductosSearchChange}
                searchTerm={productosSearchTerm}
                createText="Crear Producto"
                searchPlaceholder="Buscar por nombre, código o descripción..."
                initialColumnVisibility={{
                    descripcion: false
                }}
                isFiltered={productosEstadoFilter.length > 0}
                onClearFilters={() => setProductosEstadoFilter([])}
                toolbarContent={
                    <DataTableServerFacetedFilter
                        title="Estado"
                        options={[
                            { label: "Disponible", value: "disponible", icon: PackageCheckIcon },
                            { label: "Agotado", value: "agotado", icon: PackageIcon },
                        ]}
                        selectedValues={productosEstadoFilter}
                        onValueChange={setProductosEstadoFilter}
                    />
                }
            />

            {/* Dialogs */}
            <ProductoFormDialog
                open={isFormDialogOpen}
                onOpenChange={setIsFormDialogOpen}
                loading={productosLoading}
                onSubmit={handleFormSubmit}
                initialData={editingProducto}
                categorias={categorias}
                proveedores={proveedores}
            />

            <DeleteProductoDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                producto={deletingProducto}
                loading={productosLoading}
                handleDelete={handleDeleteProducto}
            />
        </div>
    );
}