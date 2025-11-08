"use client"

import React, {useEffect, useState} from "react";
import {Categoria} from "@/types";
import {categoriasService} from "@/features/categorias/services/categorias.service";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {Label} from "@/components/ui/label";

export default function CategoriasManagementPage() {
    const [categories, setCategories] = useState<Categoria[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // State for Create Dialog
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [newCategoryDescription, setNewCategoryDescription] = useState("");

    // State for Edit Dialog
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Categoria | null>(null);
    const [editedName, setEditedName] = useState("");
    const [editedDescription, setEditedDescription] = useState("");

    const fetchCategories = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await categoriasService.getAllCategorias();
            setCategories(data);
        } catch (error) {
            console.error("Error fetching categories:", error);
            setError("Error al cargar las categorías");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchTerm.trim()) {
            fetchCategories(); // Reload all categories if search is empty
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const data = await categoriasService.searchCategorias(searchTerm);
            setCategories(data);
        } catch (error) {
            console.error("Error searching categories:", error);
            setError("Error al buscar categorías");
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async () => {
        if (!newCategoryName.trim() || !newCategoryDescription.trim()) {
            setError("El nombre y la descripción no pueden estar vacíos");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.createCategoria({nombre: newCategoryName, descripcion: newCategoryDescription});
            setNewCategoryName("");
            setNewCategoryDescription("");
            setIsCreateDialogOpen(false);
            await fetchCategories();
        } catch (error) {
            console.error("Error creating category:", error);
            setError(error instanceof Error ? error.message : "Error al crear categoría");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (idCategoria: number) => {
        if (!confirm("¿Estás seguro de que quieres eliminar esta categoría?")) {
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.deleteCategoria(idCategoria);
            await fetchCategories();
        } catch (error) {
            console.error("Error deleting category:", error);
            setError(error instanceof Error ? error.message : "Error al eliminar categoría");
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = (category: Categoria) => {
        setEditingCategory(category);
        setEditedName(category.nombre);
        setEditedDescription(category.descripcion);
        setIsEditDialogOpen(true);
    };

    const handleUpdate = async () => {
        if (!editingCategory || !editedName.trim() || !editedDescription.trim()) {
            setError("El nombre y la descripción no pueden estar vacíos");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await categoriasService.updateCategoria(editingCategory.id, {
                nombre: editedName,
                descripcion: editedDescription
            });
            setIsEditDialogOpen(false);
            setEditingCategory(null);
            await fetchCategories();
        } catch (error) {
            console.error("Error updating category:", error);
            setError(error instanceof Error ? error.message : "Error al actualizar categoría");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold">Gestión de Categorías</h1>
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>Crear Nueva Categoría</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Crear Nueva Categoría</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">Nombre</Label>
                                <Input
                                    id="name"
                                    value={newCategoryName}
                                    onChange={(e) => setNewCategoryName(e.target.value)}
                                    className="col-span-3"
                                    placeholder="Ej. Electrónicos"
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="description" className="text-right">Descripción</Label>
                                <Input
                                    id="description"
                                    value={newCategoryDescription}
                                    onChange={(e) => setNewCategoryDescription(e.target.value)}
                                    className="col-span-3"
                                    placeholder="Ej. Dispositivos y gadgets"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleCreate} disabled={loading}>
                                {loading ? "Creando..." : "Crear Categoría"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <form onSubmit={handleSearch} className="flex gap-2 mb-8">
                <Input
                    type="text"
                    placeholder="Buscar por nombre o descripción..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-grow"
                />
                <Button type="submit" disabled={loading}>
                    {loading ? "Buscando..." : "Buscar"}
                </Button>
            </form>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4" role="alert">
                    <p>{error}</p>
                </div>
            )}

            {loading && categories.length === 0 ? (
                <div className="text-center py-8">Cargando categorías...</div>
            ) : !loading && categories.length === 0 ? (
                <div className="col-span-full text-center py-8 text-gray-500">
                    <p className="text-lg mb-2">No se encontraron categorías.</p>
                    <p>{searchTerm ? "Intenta con otra búsqueda." : "¡Crea la primera para empezar!"}</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="border rounded-lg p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-200"
                        >
                            <div>
                                <h3 className="font-bold text-lg mb-2">{category.nombre}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 min-h-[40px]">{category.descripcion}</p>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleEditClick(category)}
                                    disabled={loading}
                                >
                                    Editar
                                </Button>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => handleDelete(category.id)}
                                    disabled={loading}
                                >
                                    Eliminar
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Editar Categoría</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="edit-name" className="text-right">Nombre</Label>
                            <Input
                                id="edit-name"
                                value={editedName}
                                onChange={(e) => setEditedName(e.target.value)}
                                className="col-span-3"
                                disabled={loading}
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="edit-description" className="text-right">Descripción</Label>
                            <Input
                                id="edit-description"
                                value={editedDescription}
                                onChange={(e) => setEditedDescription(e.target.value)}
                                className="col-span-3"
                                disabled={loading}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsEditDialogOpen(false)} disabled={loading}>
                            Cancelar
                        </Button>
                        <Button onClick={handleUpdate} disabled={loading}>
                            {loading ? "Actualizando..." : "Actualizar"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}