"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {SortOrder, Venta_POS} from "@/types";
import {useVentaPos} from "@/features/ventas-pos/hooks/useVentaPos";
import {getColumns as getVentaPosColumns} from "@/features/ventas-pos/components/VentaPosTable/VentaPosTableColumns";
import {DeleteVentaPosDialog} from "@/features/ventas-pos/components/DeleteVentaPosDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {useDebounce} from "@/hooks/use-debounce";
import {VentaPosFormDialog} from "@/features/ventas-pos/components/VentaPosFormDialog";
import {CreateVentaPosDto} from "@/types/create-venta-pos.dto.type";

export default function VentaPosManagementPage() {
    const {
        ventasPos,
        paginationMeta,
        loading,
        error,
        fetchVentasPos,
        createVentaPos,
        deleteVentaPos,
        clearError,
    } = useVentaPos();

    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
    const [viewingVenta, setViewingVenta] = useState<Venta_POS | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingVenta, setDeletingVenta] = useState<Venta_POS | null>(null);

    useEffect(() => {
        fetchVentasPos({
            page: currentPage,
            limit: pageSize,
            search: debouncedSearchTerm,
            searchFields: ["id", "vendedor.nombre"],
            sortField: "creadoEn",
            sortOrder: SortOrder.DESC,
        });
        console.log(ventasPos);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm, currentPage, pageSize]);

    const handleFormSubmit = async (data: CreateVentaPosDto) => {
        await createVentaPos(data);
        setIsFormDialogOpen(false);
    };

    const handleDelete = async (id: number) => {
        await deleteVentaPos(id);
        setIsDeleteDialogOpen(false);
        setDeletingVenta(null);
    };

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

    const handleViewClick = useCallback((venta: Venta_POS) => {
        setViewingVenta(venta);
        setIsViewDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleDeleteClick = useCallback((venta: Venta_POS) => {
        setDeletingVenta(venta);
        setIsDeleteDialogOpen(true);
        clearError();
    }, [clearError]);

    const columns = useMemo(() => getVentaPosColumns(handleDeleteClick, handleViewClick), [handleDeleteClick, handleViewClick]);

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Ventas (POS)</h2>
                    <p className="text-muted-foreground">
                        Administra las ventas de punto de venta desde este panel.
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
                data={ventasPos}
                paginationMeta={paginationMeta}
                handleCreate={handleCreateClick}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onSearchChange={handleSearchChange}
                searchTerm={searchTerm}
                createText="Crear Venta"
                searchPlaceholder="Buscar por ID o vendedor..."
            />

            <VentaPosFormDialog
                open={isFormDialogOpen}
                onOpenChange={setIsFormDialogOpen}
                loading={loading}
                onSubmit={handleFormSubmit}
                mode="create"
            />

            <VentaPosFormDialog
                open={isViewDialogOpen}
                onOpenChange={setIsViewDialogOpen}
                loading={loading}
                viewData={viewingVenta}
                mode="view"
            />

            <DeleteVentaPosDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                venta={deletingVenta}
                loading={loading}
                handleDelete={handleDelete}
            />
        </div>
    );
}
