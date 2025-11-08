"use client";

import { Categoria } from "@/types";
import { Button } from "@/components/ui/button";

interface CategoriaCardProps {
    category: Categoria;
    onEdit: (category: Categoria) => void;
    onDelete: (id: number) => void;
    loading: boolean;
}

export function CategoriaCard({ category, onEdit, onDelete, loading }: CategoriaCardProps) {
    return (
        <div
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
                    onClick={() => onEdit(category)}
                    disabled={loading}
                >
                    Editar
                </Button>
                <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(category.id)}
                    disabled={loading}
                >
                    Eliminar
                </Button>
            </div>
        </div>
    );
}