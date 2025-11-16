"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {CreateOrdenCompraDto, Orden_Compra, SortOrder} from "@/types";
import {useOrdenesCompra} from "@/features/orden-compra/hooks/useOrdenesCompra";
import {useProveedores} from "@/features/proveedores/hooks/useProveedores";
import {useProductos} from "@/features/productos/hooks/useProductos";
import {
    getColumns as getOrdenCompraColumns
} from "@/features/orden-compra/components/OrdenCompraTable/OrdenCompraTableColumns";
import {DeleteOrdenCompraDialog} from "@/features/orden-compra/components/DeleteOrdenCompraDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle, CheckCircle, Clock, XCircle} from "lucide-react";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {useDebounce} from "@/hooks/use-debounce";
import {DataTableServerFacetedFilter} from "@/components/shared/DataTable/DataTableServerFacetedFilter";
import {OrdenCompraFormDialog} from "@/features/orden-compra/components/OrdenCompraFormDialog";
import {useToast} from "@/hooks/use-toast";

export default function OrdenCompraManagementPage() {
    const {toast} = useToast();

    // Main data state
    const {
        ordenesCompra,
        paginationMeta,
        loading,
        error,
        fetchOrdenesCompra,
        createOrdenCompra,
        updateOrdenCompra,
        deleteOrdenCompra,
        clearError,
    } = useOrdenesCompra();

    // Filters and pagination state
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [estadoFilter, setEstadoFilter] = useState<string[]>([]);

    // Related data state (for dropdowns in forms)
    const {proveedores, fetchProveedores} = useProveedores();
    const {productos, fetchProductos} = useProductos();

    // Dialogs state
    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
    const [viewingOrdenCompra, setViewingOrdenCompra] = useState<Orden_Compra | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingOrdenCompra, setDeletingOrdenCompra] = useState<Orden_Compra | null>(null);

    // Data fetching effects
    useEffect(() => {
        // Fetch related data for forms
        fetchProveedores({page: 1, limit: 1000}); // Assuming we want all for selection
        fetchProductos({page: 1, limit: 1000});
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const filters: Record<string, string> = {};
        if (estadoFilter.length > 0) {
            filters.estado = estadoFilter.join(',');
        }

        fetchOrdenesCompra({
            page: currentPage,
            limit: pageSize,
            search: debouncedSearchTerm,
            searchFields: ["id", "proveedor.nombre"], // Improved search
            sortField: "fechaCreacion",
            sortOrder: SortOrder.DESC,
            filter: Object.keys(filters).length > 0 ? filters : undefined,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm, currentPage, pageSize, estadoFilter]);

    // CRUD Handlers
    const handleFormSubmit = async (data: CreateOrdenCompraDto) => {
        await createOrdenCompra(data);
        setIsFormDialogOpen(false);
    };

    const handleDelete = async (id: number) => {
        await deleteOrdenCompra(id);
        setIsDeleteDialogOpen(false);
        setDeletingOrdenCompra(null);
    };

    // UI Handlers
    const handlePageChange = (page: number) => setCurrentPage(page);
    const handlePageSizeChange = (size: number) => {
        setPageSize(size);
        setCurrentPage(1);
    };
    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    const handleCreateClick = () => {
        setIsFormDialogOpen(true);
        clearError();
    };

    const handleViewClick = useCallback((ordenCompra: Orden_Compra) => {
        setViewingOrdenCompra(ordenCompra);
        setIsViewDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleDeleteClick = useCallback((ordenCompra: Orden_Compra) => {
        setDeletingOrdenCompra(ordenCompra);
        setIsDeleteDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleMarkAsReceived = useCallback(async (ordenCompra: Orden_Compra) => {
        if (ordenCompra.estado !== 'pendiente') {
            toast({
                title: "Orden no válida",
                description: "Solo se pueden marcar como recibidas las órdenes pendientes.",
                variant: "destructive",
            });
            return;
        }

        try {
            await updateOrdenCompra(ordenCompra.id, {});

            toast({
                title: "Orden actualizada",
                description: "La orden ha sido marcada como recibida.",
            });
        } catch {
            toast({
                title: "Error",
                description: "Ocurrió un error al marcar la orden como recibida.",
                variant: "destructive",
            });
        }
    }, [updateOrdenCompra, toast]);

    // Columns memoization
    const columns = useMemo(() => getOrdenCompraColumns(handleDeleteClick, handleViewClick, handleMarkAsReceived), [handleDeleteClick, handleViewClick, handleMarkAsReceived]);

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Órdenes de Compra</h2>
                    <p className="text-muted-foreground">
                        Administra las órdenes de compra a proveedores desde este panel.
                    </p>
                </div>
            </div>

            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            <DataTable
                columns={columns}
                data={ordenesCompra}
                paginationMeta={paginationMeta}
                handleCreate={handleCreateClick}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onSearchChange={handleSearchChange}
                searchTerm={searchTerm}
                createText="Crear Orden de Compra"
                searchPlaceholder="Buscar por ID o proveedor..."
                isFiltered={estadoFilter.length > 0}
                onClearFilters={() => setEstadoFilter([])}
                toolbarContent={
                    <DataTableServerFacetedFilter
                        title="Estado"
                        options={[
                            {label: "Pendiente", value: "pendiente", icon: Clock},
                            {label: "Recibido", value: "recibido", icon: CheckCircle},
                            {label: "Cancelado", value: "cancelado", icon: XCircle},
                        ]}
                        selectedValues={estadoFilter}
                        onValueChange={setEstadoFilter}
                    />
                }
            />

            <OrdenCompraFormDialog
                open={isFormDialogOpen}
                onOpenChange={setIsFormDialogOpen}
                proveedores={proveedores}
                loading={loading}
                onSubmit={handleFormSubmit}
                mode="create"
            />

            <OrdenCompraFormDialog
                open={isViewDialogOpen}
                onOpenChange={setIsViewDialogOpen}
                proveedores={proveedores}
                loading={loading}
                viewData={viewingOrdenCompra}
                mode="view"
            />

            <DeleteOrdenCompraDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                ordenCompra={deletingOrdenCompra}
                loading={loading}
                handleDelete={handleDelete}
            />
        </div>
    );
}
