"use client";

import React, {useEffect, useState} from "react";
import {Categoria, UpdateCategoriaDto} from "@/types";
import {Button} from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";

interface EditCategoriaDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    category: Categoria | null;
    loading: boolean;
    handleUpdate: (id: number, data: UpdateCategoriaDto) => Promise<void>;
}

export function EditCategoriaDialog({open, onOpenChange, category, loading, handleUpdate}: EditCategoriaDialogProps) {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");

    useEffect(() => {
        if (category) {
            setNombre(category.nombre);
            setDescripcion(category.descripcion);
        }
    }, [category]);

    const onUpdate = async () => {
        if (category) {
            await handleUpdate(category.id, {nombre, descripcion});
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Editar Categoría</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="edit-name" className="text-right">
                            Nombre
                        </Label>
                        <Input
                            id="edit-name"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="edit-description" className="text-right">
                            Descripción
                        </Label>
                        <Input
                            id="edit-description"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button onClick={onUpdate} disabled={loading}>
                        {loading ? "Actualizando..." : "Actualizar"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}