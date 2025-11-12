"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {Categoria, CreateCategoriaDto, UpdateCategoriaDto} from "@/types";
import {useCategorias} from "@/features/admin/categorias/hooks/useCategorias";
import {getColumns} from "@/features/admin/categorias/components/CategoriasTable/CategoriasTableColumns";
import {CategoriasTable} from "@/features/admin/categorias/components/CategoriasTable/CategoriasTable";
import {EditCategoriaDialog} from "@/features/admin/categorias/components/EditCategoriaDialog";
import {DeleteCategoriaDialog} from "@/features/admin/categorias/components/DeleteCategoriaDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";
import {CreateCategoriaDialog} from "@/features/admin/categorias/components/CreateCategoriaDialog";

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

    useEffect(() => {
        fetchCategorias();
    }, [fetchCategorias]);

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

            {loading ? (
                <p>Cargando categorías...</p>
            ) : (
                <CategoriasTable columns={columns} data={categorias} paginationMeta={paginationMeta}
                                 handleCreate={() => setIsCreateDialogOpen(true)}/>
            )}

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