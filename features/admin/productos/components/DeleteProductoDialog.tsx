"use client";

import React from "react";
import { Producto } from "@/types";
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

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Esta acción no se puede deshacer. Esto eliminará permanentemente el producto
                        <span className="font-bold"> {producto?.nombre}</span>.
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
