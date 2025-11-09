"use client";

import React, {useEffect, useState} from "react";
import {Categoria} from "@/types";
import {useCategorias} from "@/features/admin/categorias/hooks/useCategorias";
import {CategoriasHeader} from "@/features/admin/categorias/components/CategoriasHeader";
import {SearchBar} from "@/features/admin/categorias/components/SearchBar";
import {CategoriaList} from "@/features/admin/categorias/components/CategoriaList";
import {EditCategoriaDialog} from "@/features/admin/categorias/components/EditCategoriaDialog";
import {ErrorAlert} from "@/features/admin/categorias/components/ErrorAlert";
import {DeleteCategoriaDialog} from "@/features/admin/categorias/components/DeleteCategoriaDialog";

export default function CategoriasManagementPage() {
    const {
        categorias,
        loading,
        error,
        fetchCategorias,
        searchCategorias,
        createCategoria,
        updateCategoria,
        deleteCategoria,
        clearError
    } = useCategorias();

    const [searchTerm, setSearchTerm] = useState("");
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Categoria | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingCategory, setDeletingCategory] = useState<Categoria | null>(null);

    useEffect(() => {
        fetchCategorias();
    }, [fetchCategorias]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        await searchCategorias(searchTerm);
    };

    const handleCreate = async (name: string, description: string) => {
        await createCategoria(name, description);
    };

    const handleUpdate = async (id: number, name: string, description: string) => {
        await updateCategoria(id, name, description);
        setIsEditDialogOpen(false);
        setEditingCategory(null);
    };

    const handleDelete = async (id: number) => {
        await deleteCategoria(id);
        setIsDeleteDialogOpen(false);
        setDeletingCategory(null);
    };

    const handleEditClick = (category: Categoria) => {
        setEditingCategory(category);
        setIsEditDialogOpen(true);
        clearError();
    };

    const handleOpenDeleteDialog = (category: Categoria) => {
        setDeletingCategory(category);
        setIsDeleteDialogOpen(true);
        clearError();
    };

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <CategoriasHeader loading={loading} handleCreate={handleCreate}/>
            <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                handleSearch={handleSearch}
                loading={loading}
            />

            {error && <ErrorAlert message={error}/>}

            <CategoriaList
                categorias={categorias}
                loading={loading}
                searchTerm={searchTerm}
                onEdit={handleEditClick}
                onOpenDeleteDialog={handleOpenDeleteDialog}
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