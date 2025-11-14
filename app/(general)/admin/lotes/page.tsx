"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {
    CreateLoteDto,
    Lote,
    SortOrder,
    UpdateLoteDto
} from "@/types";
import {useProductos} from "@/features/admin/productos/hooks/useProductos";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";
import {useLotes} from "@/features/admin/lotes/hooks/useLotes";
import {getColumns as getLoteColumns} from "@/features/admin/lotes/components/LotesTable/LotesTableColumns";
import {CreateLoteDialog} from "@/features/admin/lotes/components/CreateLoteDialog";
import {EditLoteDialog} from "@/features/admin/lotes/components/EditLoteDialog";
import {DeleteLoteDialog} from "@/features/admin/lotes/components/DeleteLoteDialog";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {LotesTableToolbar} from "@/features/admin/lotes/components/LotesTable/LotesTableToolbar";
import {useDebounce} from "@/hooks/use-debounce";

export default function LotesManagementPage() {
    // Productos state (for dropdowns)
    const {productos, fetchProductos} = useProductos();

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

    // Dialogs state
    const [isCreateLoteDialogOpen, setIsCreateLoteDialogOpen] = useState(false);
    const [isEditLoteDialogOpen, setIsEditLoteDialogOpen] = useState(false);
    const [editingLote, setEditingLote] = useState<Lote | null>(null);
    const [isDeleteLoteDialogOpen, setIsDeleteLoteDialogOpen] = useState(false);
    const [deletingLote, setDeletingLote] = useState<Lote | null>(null);

    // Data fetching effects
    useEffect(() => {
        fetchProductos({page: 1, limit: 100}); //TODO Infinite limit option
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        fetchLotes({
            page: lotesCurrentPage,
            limit: lotesPageSize,
            search: debouncedLotesSearchTerm,
            searchFields: ["codigoLote,producto.nombre"],
            sortField: "fechaVencimiento",
            sortOrder: SortOrder.ASC,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lotesCurrentPage, lotesPageSize, debouncedLotesSearchTerm]);

    // Lotes Handlers
    const handleLotesPageChange = useCallback((page: number) => {
        setLotesCurrentPage(page);
    }, []);

    const handleLotesPageSizeChange = useCallback((pageSize: number) => {
        setLotesPageSize(pageSize);
        setLotesCurrentPage(1);
    }, []);

    const handleLotesSearchChange = useCallback((search: string) => {
        setLotesSearchTerm(search);
        setLotesCurrentPage(1);
    }, []);

    const handleEditLote = useCallback((lote: Lote) => {
        setEditingLote(lote);
        setIsEditLoteDialogOpen(true);
    }, []);

    const handleDeleteLote = useCallback((lote: Lote) => {
        setDeletingLote(lote);
        setIsDeleteLoteDialogOpen(true);
    }, []);

    const handleCreateLote = useCallback(
        async (data: CreateLoteDto) => {
            try {
                await createLote(data);
                setIsCreateLoteDialogOpen(false);
            } catch {
                // Error is handled by the hook
            }
        },
        [createLote]
    );

    const handleUpdateLote = useCallback(
        async (id: number, data: UpdateLoteDto) => {
            try {
                await updateLote(id, data);
                setIsEditLoteDialogOpen(false);
                setEditingLote(null);
            } catch {
                // Error is handled by the hook
            }
        },
        [updateLote]
    );

    const handleConfirmDeleteLote = useCallback(
        async (id: number) => {
            try {
                await deleteLote(id);
                setIsDeleteLoteDialogOpen(false);
                setDeletingLote(null);
            } catch {
                // Error is handled by the hook
            }
        },
        [deleteLote]
    );

    const loteColumns = useMemo(
        () => getLoteColumns(handleEditLote, handleDeleteLote),
        [handleEditLote, handleDeleteLote]
    );

    return (
        <div className="flex-1 space-y-4 px-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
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
            />

            {/* Dialogs */}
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
                handleDelete={handleConfirmDeleteLote}
            />
        </div>
    );
}
