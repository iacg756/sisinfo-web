"use client";

import React from "react";
import { Lote } from "@/types";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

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

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Esta acción no se puede deshacer. Esto eliminará permanentemente el lote con código
                        <span className="font-bold"> {lote?.codigoLote}</span>.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={loading}>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={onDelete} disabled={loading} asChild>
                        <Button variant="destructive">
                            {loading ? "Eliminando..." : "Eliminar"}
                        </Button>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
