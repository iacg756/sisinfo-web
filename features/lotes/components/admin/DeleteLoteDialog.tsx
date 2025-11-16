"use client";

import React from "react";
import { Lote } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteLoteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    lote: Lote | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteLoteDialog({
    open,
    onOpenChange,
    lote,
    loading,
    handleDelete
}: DeleteLoteDialogProps) {
    const onDelete = async () => {
        if (lote) {
            await handleDelete(lote.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente el lote con código{" "}
            <span className="font-bold">{lote?.codigoLote}</span>.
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
