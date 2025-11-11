"use client";

import React, { useState } from "react";
import { CreateCategoriaDto } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";

interface CreateCategoriaDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    handleCreate: (data: CreateCategoriaDto) => Promise<void>;
}

export function CreateCategoriaDialog({ open, onOpenChange, loading, handleCreate }: CreateCategoriaDialogProps) {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const onCreate = async () => {
        await handleCreate({ nombre, descripcion });
        setNombre("");
        setDescripcion("");
    };

    const isFormInvalid = !nombre.trim() || !descripcion.trim();

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Crear Nueva Categoría"
            onSubmit={onCreate}
            loading={loading}
            submitText="Crear Categoría"
            loadingText="Creando..."
            submitDisabled={isFormInvalid}
        >
            <FormInput
                id="name"
                label="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Electrónicos"
                disabled={loading}
            />
            <FormInput
                id="description"
                label="Descripción"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Ej. Dispositivos y gadgets"
                disabled={loading}
            />
        </FormDialog>
    );
}
