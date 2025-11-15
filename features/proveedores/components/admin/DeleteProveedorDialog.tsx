"use client";

import React from "react";
import { Proveedor } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteProveedorDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    proveedor: Proveedor | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteProveedorDialog({ open, onOpenChange, proveedor, loading, handleDelete }: DeleteProveedorDialogProps) {
    const onDelete = async () => {
        if (proveedor) {
            await handleDelete(proveedor.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente el proveedor{" "}
            <span className="font-bold">{proveedor?.nombre}</span>.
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
