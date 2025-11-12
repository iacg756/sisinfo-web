"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {useDebounce} from "@/hooks/use-debounce";
import {Categoria, CreateCategoriaDto, UpdateCategoriaDto} from "@/types";
import {useCategorias} from "@/features/admin/categorias/hooks/useCategorias";
import {getColumns} from "@/features/admin/categorias/components/CategoriasTable/CategoriasTableColumns";
import {EditCategoriaDialog} from "@/features/admin/categorias/components/EditCategoriaDialog";
import {DeleteCategoriaDialog} from "@/features/admin/categorias/components/DeleteCategoriaDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";
import {CreateCategoriaDialog} from "@/features/admin/categorias/components/CreateCategoriaDialog";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {CategoriasTableToolbar} from "@/features/admin/categorias/components/CategoriasTable/CategoriasTableToolbar";

export default function CategoriasManagementPage() {
    const {
        categorias,
        paginationMeta,
        loading,
        error,
        fetchCategorias,
        createCategoria,
        updateCategoria,
        deleteCategoria,
        clearError,
    } = useCategorias();

    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Categoria | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingCategory, setDeletingCategory] = useState<Categoria | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        fetchCategorias({page: currentPage, limit: pageSize, search: debouncedSearchTerm, searchFields: ["nombre"]});
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm, currentPage, pageSize]);

    const handleCreate = async (data: CreateCategoriaDto) => {
        await createCategoria(data);
        setIsCreateDialogOpen(false);
    };

    const handleUpdate = async (id: number, data: UpdateCategoriaDto) => {
        await updateCategoria(id, data);
        setIsEditDialogOpen(false);
        setEditingCategory(null);
    };

    const handleDelete = async (id: number) => {
        await deleteCategoria(id);
        setIsDeleteDialogOpen(false);
        setDeletingCategory(null);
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

    const handleEditClick = useCallback((category: Categoria) => {
        setEditingCategory(category);
        setIsEditDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleOpenDeleteDialog = useCallback((category: Categoria) => {
        setDeletingCategory(category);
        setIsDeleteDialogOpen(true);
        clearError();
    }, [clearError]);

    const columns = useMemo(() => getColumns(handleEditClick, handleOpenDeleteDialog), [handleEditClick, handleOpenDeleteDialog]);

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Categorías</h2>
                    <p className="text-muted-foreground">
                        Administra las categorías de la aplicación desde este panel.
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
                data={categorias}
                paginationMeta={paginationMeta}
                handleCreate={() => setIsCreateDialogOpen(true)}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onSearchChange={handleSearchChange}
                searchTerm={searchTerm}
                Toolbar={CategoriasTableToolbar}
            >
            </DataTable>

            <CreateCategoriaDialog
                open={isCreateDialogOpen}
                onOpenChange={setIsCreateDialogOpen}
                loading={loading}
                handleCreate={handleCreate}
            />

            <EditCategoriaDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                category={editingCategory}
                loading={loading}
                handleUpdate={handleUpdate}
            />

            <DeleteCategoriaDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                category={deletingCategory}
                loading={loading}
                handleDelete={handleDelete}
            />
        </div>
    );
}