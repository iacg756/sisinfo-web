"use client";

import React from "react";
import { Cupon_Descuento } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteCuponDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    cupon: Cupon_Descuento | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteCuponDialog({ open, onOpenChange, cupon, loading, handleDelete }: DeleteCuponDialogProps) {
    const onDelete = async () => {
        if (cupon) {
            await handleDelete(cupon.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente el cupón{" "}
            <span className="font-bold">{cupon?.codigo}</span>.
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
