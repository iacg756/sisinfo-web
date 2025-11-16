"use client";

import React from "react";
import { Venta_POS } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteVentaPosDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    venta: Venta_POS | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteVentaPosDialog({
    open,
    onOpenChange,
    venta,
    loading,
    handleDelete
}: DeleteVentaPosDialogProps) {
    const onDelete = async () => {
        if (venta) {
            await handleDelete(venta.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente la venta{" "}
            <span className="font-bold">#{venta?.id}</span>.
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
