"use client";

import React from "react";
import {Usuario} from "@/types";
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
import {Button} from "@/components/ui/button";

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

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Esta acción no se puede deshacer. Esto eliminará permanentemente al usuario
                        <span className="font-bold"> {usuario?.nombre}</span>.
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
