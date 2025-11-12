"use client"

import React from "react";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteSelectedCarritoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => Promise<void> | void;
    loading: boolean;
    selectedCount: number;
}

export function DeleteSelectedCarritoDialog({ open, onOpenChange, onConfirm, loading, selectedCount }: DeleteSelectedCarritoDialogProps) {
    if (selectedCount === 0) return null;

    const description = `Esta acción eliminará los ${selectedCount} productos seleccionados de tu carrito. ¿Estás seguro?`;

    return (
        <ConfirmationDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Eliminar Productos Seleccionados"
            description={description}
            onConfirm={onConfirm}
            loading={loading}
            confirmText={`Sí, Eliminar (${selectedCount})`}
            loadingText="Eliminando..."
        />
    );
}