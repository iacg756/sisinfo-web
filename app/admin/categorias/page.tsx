"use client";

import React, {useEffect, useState} from "react";
import {Categoria} from "@/types";
import {useCategorias} from "@/features/categorias/hooks/useCategorias";
import {CategoriasHeader} from "@/features/categorias/components/CategoriasHeader";
import {SearchBar} from "@/features/categorias/components/SearchBar";
import {CategoriaList} from "@/features/categorias/components/CategoriaList";
import {EditCategoriaDialog} from "@/features/categorias/components/EditCategoriaDialog";
import {ErrorAlert} from "@/features/categorias/components/ErrorAlert";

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
        if (confirm("¿Estás seguro de que quieres eliminar esta categoría?")) {
            await deleteCategoria(id);
        }
    };

    const handleEditClick = (category: Categoria) => {
        setEditingCategory(category);
        setIsEditDialogOpen(true);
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
                onDelete={handleDelete}
            />

            <EditCategoriaDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                category={editingCategory}
                loading={loading}
                handleUpdate={handleUpdate}
            />
        </div>
    );
}