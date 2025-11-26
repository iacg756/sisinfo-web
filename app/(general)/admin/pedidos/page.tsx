"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {Pedido, SortOrder, UpdatePedidoDto} from "@/types";
import {usePedidos} from "@/features/pedidos/hooks/usePedidos";
import {useUsuarios} from "@/features/usuarios/hooks/useUsuarios";
import {getColumns as getPedidoColumns} from "@/features/pedidos/components/admin/PedidosTable/PedidosTableColumns";
import {DeletePedidoDialog} from "@/features/pedidos/components/admin/DeletePedidoDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {useDebounce} from "@/hooks/use-debounce";
import {PedidoFormDialog} from "@/features/pedidos/components/admin/PedidoFormDialog";
import {PedidoDetallesDialog} from "@/features/pedidos/components/admin/PedidoDetallesDialog";

export default function PedidosManagementPage() {
    const {
        pedidos,
        paginationMeta,
        loading: pedidosLoading,
        error: pedidosError,
        fetchPedidos,
        updatePedido,
        deletePedido,
        clearError: pedidosClearError,
        getPedido,
    } = usePedidos();

    const {repartidores, fetchRepartidores} = useUsuarios();

    const [pedidosSearchTerm, setPedidosSearchTerm] = useState("");
    const debouncedPedidosSearchTerm = useDebounce(pedidosSearchTerm, 500);
    const [pedidosCurrentPage, setPedidosCurrentPage] = useState(1);
    const [pedidosPageSize, setPedidosPageSize] = useState(10);
    const [pedidosEstadoFilter, setPedidosEstadoFilter] = useState<string[]>([]);

    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [editingPedido, setEditingPedido] = useState<Pedido | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingPedido, setDeletingPedido] = useState<Pedido | null>(null);
    const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
    const [viewingPedido, setViewingPedido] = useState<Pedido | null>(null);

    useEffect(() => {
        fetchRepartidores();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const filters: Record<string, string> = {};
        if (pedidosEstadoFilter.length > 0) {
            filters.estado = pedidosEstadoFilter.join(',');
        }

        fetchPedidos({
            page: pedidosCurrentPage,
            limit: pedidosPageSize,
            search: debouncedPedidosSearchTerm,
            searchFields: ["id", "cliente.nombres", "cliente.apellidos"],
            sortField: "creado_en",
            sortOrder: SortOrder.DESC,
            filter: Object.keys(filters).length > 0 ? filters : undefined,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedPedidosSearchTerm, pedidosCurrentPage, pedidosPageSize, pedidosEstadoFilter]);

    const handleFormSubmit = async (data: UpdatePedidoDto) => {
        if (editingPedido) {
            await updatePedido(editingPedido.id, data);
        }
        setIsFormDialogOpen(false);
        setEditingPedido(null);
    };

    const handleDeletePedido = async (id: number) => {
        await deletePedido(id);
        setIsDeleteDialogOpen(false);
        setDeletingPedido(null);
    };

    const handlePedidosPageChange = (page: number) => setPedidosCurrentPage(page);

    const handlePedidosPageSizeChange = (pageSize: number) => {
        setPedidosPageSize(pageSize);
        setPedidosCurrentPage(1);
    };

    const handlePedidosSearchChange = (value: string) => {
        setPedidosSearchTerm(value);
        setPedidosCurrentPage(1);
    };

    const handleEditPedidoClick = useCallback((pedido: Pedido) => {
        setEditingPedido(pedido);
        setIsFormDialogOpen(true);
        pedidosClearError();
    }, [pedidosClearError]);

    const handleViewClick = useCallback(async (pedido: Pedido) => {
        const fullPedido = await getPedido(pedido.id);
        if (fullPedido) {
            setViewingPedido(fullPedido);
            setIsViewDialogOpen(true);
        }
    }, [getPedido]);

    const handleOpenDeletePedidoDialog = useCallback((pedido: Pedido) => {
        setDeletingPedido(pedido);
        setIsDeleteDialogOpen(true);
        pedidosClearError();
    }, [pedidosClearError]);

    const pedidoColumns = useMemo(() => getPedidoColumns(handleEditPedidoClick, handleOpenDeletePedidoDialog, handleViewClick), [handleEditPedidoClick, handleOpenDeletePedidoDialog, handleViewClick]);


    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Pedidos</h2>
                    <p className="text-muted-foreground">
                        Administra los pedidos de la aplicación desde este panel.
                    </p>
                </div>
            </div>

            {pedidosError && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{pedidosError}</AlertDescription>
                </Alert>
            )}

            <DataTable
                columns={pedidoColumns}
                data={pedidos}
                paginationMeta={paginationMeta}
                onPageChange={handlePedidosPageChange}
                onPageSizeChange={handlePedidosPageSizeChange}
                onSearchChange={handlePedidosSearchChange}
                searchTerm={pedidosSearchTerm}
                searchPlaceholder="Buscar por ID, nombre o apellido del cliente..."
                isFiltered={pedidosEstadoFilter.length > 0}
                onClearFilters={() => setPedidosEstadoFilter([])}
                hasCreateButton={false}
            />

            <PedidoFormDialog
                open={isFormDialogOpen}
                onOpenChange={setIsFormDialogOpen}
                loading={pedidosLoading}
                onSubmit={handleFormSubmit}
                initialData={editingPedido}
                repartidores={repartidores}
            />

            <PedidoDetallesDialog
                open={isViewDialogOpen}
                onOpenChange={setIsViewDialogOpen}
                pedido={viewingPedido}
            />

            <DeletePedidoDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                pedido={deletingPedido}
                loading={pedidosLoading}
                handleDelete={handleDeletePedido}
            />
        </div>
    );
}
