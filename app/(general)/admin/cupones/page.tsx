"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import { Cupon_Descuento, CreateCuponDescuentoDto, UpdateCuponDescuentoDto } from "@/types";
import { useCupones } from "@/features/cupones/hooks/useCupones";
import { getColumns } from "@/features/cupones/components/admin/CuponesTable/CuponesTableColumns";
import { DeleteCuponDialog } from "@/features/cupones/components/admin/DeleteCuponDialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { DataTable } from "@/components/shared/DataTable/DataTable";
import { CuponFormDialog } from "@/features/cupones/components/admin/CuponFormDialog";

export default function CuponesManagementPage() {
    const {
        cupones,
        paginationMeta,
        loading,
        error,
        fetchCupones,
        createCupon,
        updateCupon,
        deleteCupon,
        clearError,
    } = useCupones();

    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [editingCupon, setEditingCupon] = useState<Cupon_Descuento | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingCupon, setDeletingCupon] = useState<Cupon_Descuento | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        fetchCupones({ page: currentPage, limit: pageSize, search: debouncedSearchTerm, searchFields: ["codigo"] });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm, currentPage, pageSize]);

    const handleFormSubmit = async (data: CreateCuponDescuentoDto | UpdateCuponDescuentoDto) => {
        if (editingCupon) {
            await updateCupon(editingCupon.id, data as UpdateCuponDescuentoDto);
        } else {
            await createCupon(data as CreateCuponDescuentoDto);
        }
        setIsFormDialogOpen(false);
        setEditingCupon(null);
    };

    const handleDelete = async (id: number) => {
        await deleteCupon(id);
        setIsDeleteDialogOpen(false);
        setDeletingCupon(null);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handlePageSizeChange = (newPageSize: number) => {
        setPageSize(newPageSize);
        setCurrentPage(1);
    };

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
    }

    const handleEditClick = useCallback((cupon: Cupon_Descuento) => {
        setEditingCupon(cupon);
        setIsFormDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleCreateClick = () => {
        setEditingCupon(null);
        setIsFormDialogOpen(true);
    }

    const handleOpenDeleteDialog = useCallback((cupon: Cupon_Descuento) => {
        setDeletingCupon(cupon);
        setIsDeleteDialogOpen(true);
        clearError();
    }, [clearError]);

    const columns = useMemo(() => getColumns(handleEditClick, handleOpenDeleteDialog), [handleEditClick, handleOpenDeleteDialog]);

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Cupones</h2>
                    <p className="text-muted-foreground">
                        Administra los cupones de descuento de la aplicación desde este panel.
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
                data={cupones}
                paginationMeta={paginationMeta || undefined}
                handleCreate={handleCreateClick}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onSearchChange={handleSearchChange}
                searchTerm={searchTerm}
                createText="Crear Cupón"
                searchPlaceholder="Filtrar por código..."
            >
            </DataTable>

            <CuponFormDialog
                open={isFormDialogOpen}
                onOpenChange={setIsFormDialogOpen}
                loading={loading}
                onSubmit={handleFormSubmit}
                initialData={editingCupon}
            />

            <DeleteCuponDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                cupon={deletingCupon}
                loading={loading}
                handleDelete={handleDelete}
            />
        </div>
    );
}
