"use client";

import React from "react";
import { Usuario } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteUsuarioDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    usuario: Usuario | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteUsuarioDialog({
    open,
    onOpenChange,
    usuario,
    loading,
    handleDelete
}: DeleteUsuarioDialogProps) {
    const onDelete = async () => {
        if (usuario) {
            await handleDelete(usuario.id);
        }
    };

    const description = (
        <>
            Esta acción no se puede deshacer. Esto eliminará permanentemente al usuario{" "}
            <span className="font-bold">{usuario?.nombre}</span>.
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
