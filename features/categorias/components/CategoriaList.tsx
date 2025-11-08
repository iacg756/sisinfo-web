"use client";

import {Categoria} from "@/types";
import {CategoriaCard} from "./CategoriaCard";

interface CategoriaListProps {
    categorias: Categoria[];
    loading: boolean;
    searchTerm: string;
    onEdit: (category: Categoria) => void;
    onOpenDeleteDialog: (category: Categoria) => void;
}

export function CategoriaList({categorias, loading, searchTerm, onEdit, onOpenDeleteDialog}: CategoriaListProps) {
    if (loading && categorias.length === 0) {
        return <div className="text-center py-8">Cargando categorías...</div>;
    }

    if (!loading && categorias.length === 0) {
        return (
            <div className="col-span-full text-center py-8 text-gray-500">
                <p className="text-lg mb-2">No se encontraron categorías.</p>
                <p>{searchTerm ? "Intenta con otra búsqueda." : "¡Crea la primera para empezar!"}</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categorias.map((category) => (
                <CategoriaCard
                    key={category.id}
                    category={category}
                    onEdit={onEdit}
                    onOpenDeleteDialog={onOpenDeleteDialog}
                    loading={loading}
                />
            ))}
        </div>
    );
}