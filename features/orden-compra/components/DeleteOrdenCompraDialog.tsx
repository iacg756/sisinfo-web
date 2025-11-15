"use client";

import React from "react";
import { Orden_Compra } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteOrdenCompraDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    ordenCompra: Orden_Compra | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteOrdenCompraDialog({
    open,
    onOpenChange,
    ordenCompra,
    loading,
    handleDelete
}: DeleteOrdenCompraDialogProps) {
    const onDelete = async () => {
        if (ordenCompra) {
            await handleDelete(ordenCompra.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente la orden de compra{" "}
            <span className="font-bold">#{ordenCompra?.id}</span> del proveedor{" "}
            <span className="font-bold">{ordenCompra?.proveedor.nombre}</span>.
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
