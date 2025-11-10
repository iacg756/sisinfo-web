"use client";

import React, {useState} from "react";
import {Button} from "@/components/ui/button";
import {Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {CreateCategoriaDto} from "@/types";

interface CreateCategoriaDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    handleCreate: (data: CreateCategoriaDto) => Promise<void>;
}

export function CreateCategoriaDialog({open, onOpenChange, loading, handleCreate}: CreateCategoriaDialogProps) {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const onCreate = async () => {
        await handleCreate({nombre, descripcion});
        setNombre("");
        setDescripcion("");
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Crear Nueva Categoría</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Nombre
                        </Label>
                        <Input
                            id="name"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="col-span-3"
                            placeholder="Ej. Electrónicos"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="description" className="text-right">
                            Descripción
                        </Label>
                        <Input
                            id="description"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="col-span-3"
                            placeholder="Ej. Dispositivos y gadgets"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={onCreate} disabled={loading}>
                        {loading ? "Creando..." : "Crear Categoría"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
