"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
    CreateLoteDto,
    Lote,
    SortOrder,
    UpdateLoteDto
} from "@/types";
import { useProductos } from "@/features/productos/hooks/useProductos";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useLotes } from "@/features/lotes/hooks/useLotes";
import { getColumns as getLoteColumns } from "@/features/lotes/components/admin/LotesTable/LotesTableColumns";
import { DeleteLoteDialog } from "@/features/lotes/components/admin/DeleteLoteDialog";
import { DataTable } from "@/components/shared/DataTable/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import { LoteFormDialog } from "@/features/lotes/components/admin/LoteFormDialog";
import apiClient from "@/lib/axios/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function LotesManagementPage() {
    // Productos state (for dropdowns)
    const { productos, fetchProductos } = useProductos();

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
    } = useLotes();
    const [lotesSearchTerm, setLotesSearchTerm] = useState("");
    const debouncedLotesSearchTerm = useDebounce(lotesSearchTerm, 500);
    const [lotesCurrentPage, setLotesCurrentPage] = useState(1);
    const [lotesPageSize, setLotesPageSize] = useState(10);

    // Dialogs state
    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [editingLote, setEditingLote] = useState<Lote | null>(null);
    const [isDeleteLoteDialogOpen, setIsDeleteLoteDialogOpen] = useState(false);
    const [deletingLote, setDeletingLote] = useState<Lote | null>(null);

    // Manual triggers state
    const [verifyingVencidos, setVerifyingVencidos] = useState(false);
    const { toast } = useToast();

    // Data fetching effects
    useEffect(() => {
        fetchProductos({ page: 1, limit: 100 }); //TODO Infinite limit option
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
        setIsFormDialogOpen(true);
    }, []);

    const handleCreateLoteClick = () => {
        setEditingLote(null);
        setIsFormDialogOpen(true);
    }

    const handleDeleteLote = useCallback((lote: Lote) => {
        setDeletingLote(lote);
        setIsDeleteLoteDialogOpen(true);
    }, []);

    const handleFormSubmit = useCallback(
        async (data: CreateLoteDto | UpdateLoteDto) => {
            try {
                if (editingLote) {
                    await updateLote(editingLote.id, data as UpdateLoteDto);
                } else {
                    await createLote(data as CreateLoteDto);
                }
                setIsFormDialogOpen(false);
                setEditingLote(null);
            } catch {
                // Error is handled by the hook
            }
        },
        [createLote, updateLote, editingLote]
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

    // Manual triggers handlers
    const handleVerificarVencidos = async () => {
        try {
            setVerifyingVencidos(true);
            await apiClient.put('/lote/verificar-vencidos');
            toast({
                title: "Vencimientos verificados",
                description: "El proceso de verificación de vencimientos se ha iniciado correctamente.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo verificar los vencimientos.",
                variant: "destructive",
            });
        } finally {
            setVerifyingVencidos(false);
        }
    };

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
                <div className="flex items-center space-x-2">
                    <Button onClick={handleVerificarVencidos} disabled={verifyingVencidos} variant="outline">
                        {verifyingVencidos ? "Verificando..." : "Verificar Vencidos"}
                    </Button>
                </div>
            </div>

            {lotesError && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{lotesError}</AlertDescription>
                </Alert>
            )}

            <DataTable
                columns={loteColumns}
                data={lotes}
                paginationMeta={lotesPaginationMeta}
                handleCreate={handleCreateLoteClick}
                onPageChange={handleLotesPageChange}
                onPageSizeChange={handleLotesPageSizeChange}
                onSearchChange={handleLotesSearchChange}
                searchTerm={lotesSearchTerm}
                createText="Crear Lote"
                searchPlaceholder="Buscar por código de lote o producto..."
            />

            {/* Dialogs */}
            <LoteFormDialog
                open={isFormDialogOpen}
                onOpenChange={setIsFormDialogOpen}
                productos={productos}
                loading={lotesLoading}
                onSubmit={handleFormSubmit}
                initialData={editingLote}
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

