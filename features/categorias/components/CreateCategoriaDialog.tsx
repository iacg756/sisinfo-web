"use client";

import React, {useState} from "react";
import {Button} from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";

interface CreateCategoriaDialogProps {
    loading: boolean;
    handleCreate: (name: string, description: string) => Promise<void>;
}

export function CreateCategoriaDialog({loading, handleCreate}: CreateCategoriaDialogProps) {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const onCreate = async () => {
        await handleCreate(name, description);
        // Only close if handleCreate was successful, which we can't know from here directly.
        // The parent component will control the error state. If no error, we assume success.
        // A better approach might be for handleCreate to return a boolean.
        setName("");
        setDescription("");
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen} modal={false}>
            <DialogTrigger asChild>
                <Button>Crear Nueva Categoría</Button>
            </DialogTrigger>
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
                            value={name}
                            onChange={(e) => setName(e.target.value)}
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
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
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
