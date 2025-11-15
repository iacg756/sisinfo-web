"use client";

import React from "react";
import { Categoria } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteCategoriaDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    category: Categoria | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteCategoriaDialog({ open, onOpenChange, category, loading, handleDelete }: DeleteCategoriaDialogProps) {
    const onDelete = async () => {
        if (category) {
            await handleDelete(category.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente la categoría{" "}
            <span className="font-bold">{category?.nombre}</span>.
        </>
    );

    return (
        <ConfirmationDialog
            open={open}
            onOpenChange={onOpenChange}
            title="¿Estás seguro?"
            description={description}
            onConfirm={onDelete}
            loading={loading}
            confirmText="Eliminar"
            loadingText="Eliminando..."
        />
    );
}
