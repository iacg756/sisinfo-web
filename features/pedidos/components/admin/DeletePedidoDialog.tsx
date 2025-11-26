"use client";

import React from "react";
import { Pedido } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeletePedidoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    pedido: Pedido | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeletePedidoDialog({
    open,
    onOpenChange,
    pedido,
    loading,
    handleDelete
}: DeletePedidoDialogProps) {
    const onDelete = async () => {
        if (pedido) {
            await handleDelete(pedido.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente el pedido con ID{" "}
            <span className="font-bold">{pedido?.id}</span>.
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
