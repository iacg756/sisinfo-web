"use client";

import React from "react";
import { Producto } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteProductoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    producto: Producto | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteProductoDialog({
    open,
    onOpenChange,
    producto,
    loading,
    handleDelete
}: DeleteProductoDialogProps) {
    const onDelete = async () => {
        if (producto) {
            await handleDelete(producto.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente el producto{" "}
            <span className="font-bold">{producto?.nombre}</span>.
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
