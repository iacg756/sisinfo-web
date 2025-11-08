"use client";

import React, {useCallback, useEffect, useState} from "react";
import {Categoria} from "@/types";
import {categoriasService} from "@/features/categorias/services/categorias.service";
import {CategoriasHeader} from "@/features/categorias/components/CategoriasHeader";
import {SearchBar} from "@/features/categorias/components/SearchBar";
import {CategoriaList} from "@/features/categorias/components/CategoriaList";
import {EditCategoriaDialog} from "@/features/categorias/components/EditCategoriaDialog";
import {ErrorAlert} from "@/features/categorias/components/ErrorAlert";

export default function CategoriasManagementPage() {
    const [categories, setCategories] = useState<Categoria[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // State for Edit Dialog
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Categoria | null>(null);

    const fetchCategories = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await categoriasService.getAllCategorias();
            setCategories(data);
        } catch (err) {
            setError("Error al cargar las categorías");
            console.error("Error fetching categories:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchTerm.trim()) {
            fetchCategories();
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const data = await categoriasService.searchCategorias(searchTerm);
            setCategories(data);
        } catch (err) {
            setError("Error al buscar categorías");
            console.error("Error searching categories:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (name: string, description: string) => {
        if (!name.trim() || !description.trim()) {
            setError("El nombre y la descripción no pueden estar vacíos");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.createCategoria({nombre: name, descripcion: description});
            await fetchCategories();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al crear la categoría");
            console.error("Error creating category:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("¿Estás seguro de que quieres eliminar esta categoría?")) {
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.deleteCategoria(id);
            await fetchCategories();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al eliminar la categoría");
            console.error("Error deleting category:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = (category: Categoria) => {
        setEditingCategory(category);
        setIsEditDialogOpen(true);
    };

    const handleUpdate = async (id: number, name: string, description: string) => {
        if (!name.trim() || !description.trim()) {
            setError("El nombre y la descripción no pueden estar vacíos");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.updateCategoria(id, {nombre: name, descripcion: description});
            setIsEditDialogOpen(false);
            setEditingCategory(null);
            await fetchCategories();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al actualizar la categoría");
            console.error("Error updating category:", err);
        } finally {
            setLoading(false);
        }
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
                categories={categories}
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