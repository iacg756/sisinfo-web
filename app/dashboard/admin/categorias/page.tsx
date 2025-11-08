"use client"

import React, {useEffect, useState} from "react";
import {Categoria} from "@/types";
import {categoriasService} from "@/features/categorias/services/categorias.service";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,} from "@/components/ui/dialog";

export default function CategoriasManagementPage() {
    const [categories, setCategorias] = useState<Categoria[]>([]);
    const [filteredCategories, setFilteredCategorias] = useState<Categoria[]>([]);
    const [newCategoryName, setNewNombreCategoria] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Estados para el diálogo de edición
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [editingCategoria, setEditingCategoria] = useState<Categoria | null>(null);
    const [editedNombre, setEditedNombre] = useState("");

    const fetchCategorias = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await categoriasService.getAllCategorias();
            setCategorias(data);
            setFilteredCategorias(data);
        } catch (error) {
            console.error("Error al cargar categorías:", error);
            setError("Error al cargar las categorías");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCategorias();
    }, []);

    // Función para manejar la búsqueda
    const handleSearch = (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        if (!searchTerm.trim()) {
            setFilteredCategorias(categories);
            return;
        }

        const filtered = categories.filter(category =>
            category.nombre.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredCategorias(filtered);
    };

    // Efecto para buscar automáticamente cuando cambia el término de búsqueda
    useEffect(() => {
        handleSearch();
    }, [searchTerm, categories]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCategoryName.trim()) {
            setError("El nombre de la categoría no puede estar vacío");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.createCategoria({nombre: newCategoryName, descripcion: ""}); //todo descripcion
            setNewNombreCategoria("");
            await fetchCategorias();
        } catch (error) {
            console.error("Error al crear categoría:", error);
            setError(error instanceof Error ? error.message : "Error al crear categoría");
        } finally {
            setLoading(false);
        }
    }

    const handleDelete = async (idCategoria: number) => {
        if (!confirm("¿Estás seguro de que quieres eliminar esta categoría?")) {
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.deleteCategoria(idCategoria);
            await fetchCategorias();
        } catch (error) {
            console.error("Error al eliminar categoría:", error);
            setError(error instanceof Error ? error.message : "Error al eliminar categoría");
        } finally {
            setLoading(false);
        }
    }

    // Funciones para manejar la edición
    const handleEditClick = (category: Categoria) => {
        setEditingCategoria(category);
        setEditedNombre(category.nombre);
        setIsEditDialogOpen(true);
    };

    const handleUpdate = async () => {
        if (!editingCategoria || !editedNombre.trim()) {
            setError("El nombre de la categoría no puede estar vacío");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.updateCategoria(editingCategoria.id, {nombre: editedNombre, descripcion: ""});//todo descripcion
            setIsEditDialogOpen(false);
            setEditingCategoria(null);
            setEditedNombre("");
            await fetchCategorias();
        } catch (error) {
            console.error("Error al actualizar categoría:", error);
            setError(error instanceof Error ? error.message : "Error al actualizar categoría");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8">
            {/* Contenedor del título y la barra de búsqueda */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <h1 className="text-3xl font-bold">Gestión de Categorías</h1>

                {/* Barra de búsqueda */}
                <form onSubmit={handleSearch} className="flex gap-4 flex-grow sm:flex-grow-0 max-w-full sm:max-w-md">
                    <Input
                        type="text"
                        placeholder="Buscar categorías..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-grow"
                    />
                    <Button type="submit" disabled={loading}>
                        Buscar
                    </Button>
                </form>
            </div>
            {/* Mostrar errores */}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {/* Formulario de Creación */}
            <form onSubmit={handleCreate} className="flex gap-4 mb-8">
                <Input
                    type="text"
                    placeholder="Ingresar categoría nueva"
                    value={newCategoryName}
                    onChange={(e) => setNewNombreCategoria(e.target.value)}
                    className="flex-grow"
                    disabled={loading}
                />
                <Button type="submit" disabled={loading}>
                    {loading ? "Creando..." : "Crear Categoría"}
                </Button>
            </form>

            {/* Grid de Categorías */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {loading && filteredCategories.length === 0 ? (
                    <div className="col-span-full text-center py-8">Cargando categorías...</div>
                ) : filteredCategories.length === 0 ? (
                    <div className="col-span-full text-center py-8 text-gray-500">
                        {searchTerm ? "No se encontraron categorías" : "No hay categorías. ¡Crea la primera!"}
                    </div>
                ) : (
                    filteredCategories.map((category) => (
                        <div
                            key={category.id}
                            className="flex flex-col justify-between p-4 border rounded-md cursor-pointer min-h-[120px]"
                            onClick={() => !loading && handleEditClick(category)}
                        >
                            <span className="font-medium text-lg mb-2">{category.nombre}</span>
                            <div className="flex justify-end mt-auto" onClick={(e) => e.stopPropagation()}>
                                <Button
                                    size="sm"
                                    type="submit"
                                    onClick={() => handleDelete(category.id)}
                                    disabled={loading}
                                >
                                    Eliminar
                                </Button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Diálogo de Edición */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Editar Categoría</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <Input
                            value={editedNombre}
                            onChange={(e) => setEditedNombre(e.target.value)}
                            placeholder="Nuevo nombre de categoría"
                            disabled={loading}
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setIsEditDialogOpen(false)}
                            disabled={loading}
                        >
                            Cancelar
                        </Button>
                        <Button
                            onClick={handleUpdate}
                            disabled={loading}
                        >
                            {loading ? "Actualizando..." : "Actualizar"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}