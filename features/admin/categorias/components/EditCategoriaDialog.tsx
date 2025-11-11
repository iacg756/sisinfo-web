"use client";

import React, {useEffect, useState} from "react";
import {Categoria, UpdateCategoriaDto} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormInput} from "@/components/shared/Form/FormInput";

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
            setDescripcion(category.descripcion || "");
        }
    }, [category]);

    const onUpdate = async () => {
        if (category) {
            await handleUpdate(category.id, {nombre, descripcion});
        }
    };

    const isFormInvalid = !nombre.trim() || !descripcion.trim() || (nombre.trim() === category?.nombre && descripcion.trim() === (category?.descripcion || ""));

    console.log(
        nombre.trim(),
        category?.nombre,
        descripcion.trim(),
        category?.descripcion
    )
    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Editar Categoría"
            onSubmit={onUpdate}
            loading={loading}
            submitText="Actualizar"
            loadingText="Actualizando..."
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid}
        >
            <FormInput
                id="edit-name"
                label="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={loading}
            />
            <FormInput
                id="edit-description"
                label="Descripción"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                disabled={loading}
            />
        </FormDialog>
    );
}