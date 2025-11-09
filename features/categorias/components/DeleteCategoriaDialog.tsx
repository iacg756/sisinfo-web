"use client";

import React from "react";
import {Categoria} from "@/types";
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

interface DeleteCategoriaDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    category: Categoria | null;
    loading: boolean;
    handleDelete: (id: number) => Promise<void>;
}

export function DeleteCategoriaDialog({
                                          open,
                                          onOpenChange,
                                          category,
                                          loading,
                                          handleDelete
                                      }: DeleteCategoriaDialogProps) {
    const onDelete = async () => {
        if (category) {
            await handleDelete(category.id);
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Esta acción no se puede deshacer. Esto eliminará permanentemente la categoría
                        <span className="font-bold"> {category?.nombre}</span>.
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
