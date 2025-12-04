"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Devolucion, SortOrder } from "@/types";
import { useDevoluciones } from "@/features/devoluciones/hooks/useDevoluciones";
import { getColumns } from "@/features/devoluciones/components/admin/DevolucionesTable/DevolucionesTableColumns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle, Clock, XCircle } from "lucide-react";
import { DataTable } from "@/components/shared/DataTable/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import { DataTableServerFacetedFilter } from "@/components/shared/DataTable/DataTableServerFacetedFilter";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { DevolucionFormDialog } from "@/features/devoluciones/components/admin/DevolucionFormDialog";
import { DevolucionDetallesDialog } from "@/features/devoluciones/components/admin/DevolucionDetallesDialog";

export default function DevolucionesManagementPage() {
    const {
        devoluciones,
        paginationMeta,
        loading,
        error,
        fetchDevoluciones,
        updateDevolucion,
        deleteDevolucion,
        clearError,
    } = useDevoluciones();

    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [estadoFilter, setEstadoFilter] = useState<string[]>([]);

    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingDevolucion, setDeletingDevolucion] = useState<Devolucion | null>(null);

    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [editingDevolucion, setEditingDevolucion] = useState<Devolucion | null>(null);
    const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
    const [viewingDevolucion, setViewingDevolucion] = useState<Devolucion | null>(null);

    useEffect(() => {
        const filters: Record<string, string[]> = {};
        if (estadoFilter.length > 0) {
            filters.estado = estadoFilter;
        }

        fetchDevoluciones({
            page: currentPage,
            limit: pageSize,
            search: debouncedSearchTerm,
            searchFields: ["motivo"], // Add more fields if backend supports them like pedido.id via join
            sortField: "id",
            sortOrder: SortOrder.DESC,
            filter: Object.keys(filters).length > 0 ? filters : undefined,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm, currentPage, pageSize, estadoFilter]);

    const handleDeleteClick = useCallback((devolucion: Devolucion) => {
        setDeletingDevolucion(devolucion);
        setIsDeleteDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleEditClick = useCallback((devolucion: Devolucion) => {
        setEditingDevolucion(devolucion);
        setIsFormDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleViewClick = useCallback((devolucion: Devolucion) => {
        setViewingDevolucion(devolucion);
        setIsViewDialogOpen(true);
    }, []);

    const handleFormSubmit = async (data: Partial<Devolucion>) => {
        if (editingDevolucion) {
            await updateDevolucion(editingDevolucion.id, data);
        }
        setIsFormDialogOpen(false);
        setEditingDevolucion(null);
    };

    const confirmDelete = async () => {
        if (deletingDevolucion) {
            await deleteDevolucion(deletingDevolucion.id);
            setIsDeleteDialogOpen(false);
            setDeletingDevolucion(null);
        }
    };

    const columns = useMemo(() => getColumns(handleViewClick, handleEditClick, handleDeleteClick), [handleViewClick, handleEditClick, handleDeleteClick]);

    const handlePageChange = (page: number) => setCurrentPage(page);

    const handlePageSizeChange = (size: number) => {
        setPageSize(size);
        setCurrentPage(1);
    };

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Devoluciones</h2>
                    <p className="text-muted-foreground">
                        Administra las devoluciones y cancelaciones desde este panel.
                    </p>
                </div>
            </div>

            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            <DataTable
                columns={columns}
                data={devoluciones}
                paginationMeta={paginationMeta}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onSearchChange={handleSearchChange}
                searchTerm={searchTerm}
                searchPlaceholder="Buscar por motivo..."
                isFiltered={estadoFilter.length > 0}
                onClearFilters={() => setEstadoFilter([])}
                hasCreateButton={false}
                toolbarContent={
                    <div className={"flex gap-2"}>
                        <DataTableServerFacetedFilter
                            title="Estado"
                            options={[
                                { label: "Pendiente", value: "pendiente", icon: Clock },
                                { label: "Aprobado", value: "aprobado", icon: CheckCircle },
                                { label: "Rechazado", value: "rechazado", icon: XCircle },
                            ]}
                            selectedValues={estadoFilter}
                            onValueChange={setEstadoFilter}
                        />
                    </div>
                }
            />

            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Esta acción eliminará el registro de devolución permanentemente.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
                            Eliminar
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <DevolucionFormDialog
                open={isFormDialogOpen}
                onOpenChange={setIsFormDialogOpen}
                loading={loading}
                onSubmit={handleFormSubmit}
                initialData={editingDevolucion}
            />

            <DevolucionDetallesDialog
                open={isViewDialogOpen}
                onOpenChange={setIsViewDialogOpen}
                devolucion={viewingDevolucion}
            />
        </div>
    );
}
