"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {useDebounce} from "@/hooks/use-debounce";
import {Proveedor, CreateProveedorDto, UpdateProveedorDto} from "@/types";
import {useProveedores} from "@/features/admin/proveedores/hooks/useProveedores";
import {getColumns} from "@/features/admin/proveedores/components/ProveedoresTable/ProveedoresTableColumns";
import {EditProveedorDialog} from "@/features/admin/proveedores/components/EditProveedorDialog";
import {DeleteProveedorDialog} from "@/features/admin/proveedores/components/DeleteProveedorDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";
import {CreateProveedorDialog} from "@/features/admin/proveedores/components/CreateProveedorDialog";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {ProveedoresTableToolbar} from "@/features/admin/proveedores/components/ProveedoresTable/ProveedoresTableToolbar";

export default function ProveedoresManagementPage() {
    const {
        proveedores,
        paginationMeta,
        loading,
        error,
        fetchProveedores,
        createProveedor,
        updateProveedor,
        deleteProveedor,
        clearError,
    } = useProveedores();

    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [editingProveedor, setEditingProveedor] = useState<Proveedor | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingProveedor, setDeletingProveedor] = useState<Proveedor | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        fetchProveedores({page: currentPage, limit: pageSize, search: debouncedSearchTerm, searchFields: ["nombre"]});
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm, currentPage, pageSize]);

    const handleCreate = async (data: CreateProveedorDto) => {
        await createProveedor(data);
        setIsCreateDialogOpen(false);
    };

    const handleUpdate = async (id: number, data: UpdateProveedorDto) => {
        await updateProveedor(id, data);
        setIsEditDialogOpen(false);
        setEditingProveedor(null);
    };

    const handleDelete = async (id: number) => {
        await deleteProveedor(id);
        setIsDeleteDialogOpen(false);
        setDeletingProveedor(null);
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

    const handleEditClick = useCallback((proveedor: Proveedor) => {
        setEditingProveedor(proveedor);
        setIsEditDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleOpenDeleteDialog = useCallback((proveedor: Proveedor) => {
        setDeletingProveedor(proveedor);
        setIsDeleteDialogOpen(true);
        clearError();
    }, [clearError]);

    const columns = useMemo(() => getColumns(handleEditClick, handleOpenDeleteDialog), [handleEditClick, handleOpenDeleteDialog]);

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Proveedores</h2>
                    <p className="text-muted-foreground">
                        Administra los proveedores de la aplicación desde este panel.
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
                data={proveedores}
                paginationMeta={paginationMeta}
                handleCreate={() => setIsCreateDialogOpen(true)}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onSearchChange={handleSearchChange}
                searchTerm={searchTerm}
                Toolbar={ProveedoresTableToolbar}
            >
            </DataTable>

            <CreateProveedorDialog
                open={isCreateDialogOpen}
                onOpenChange={setIsCreateDialogOpen}
                loading={loading}
                handleCreate={handleCreate}
            />

            <EditProveedorDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                proveedor={editingProveedor}
                loading={loading}
                handleUpdate={handleUpdate}
            />

            <DeleteProveedorDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                proveedor={deletingProveedor}
                loading={loading}
                handleDelete={handleDelete}
            />
        </div>
    );
}
