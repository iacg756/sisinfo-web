"use client";

import React, { useEffect, useState } from "react";
import { Categoria, CreateCategoriaDto, UpdateCategoriaDto } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";

interface CategoriaFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit: (data: CreateCategoriaDto | UpdateCategoriaDto) => Promise<void>;
    initialData?: Categoria | null;
}

export function CategoriaFormDialog({
    open,
    onOpenChange,
    loading,
    onSubmit,
    initialData,
}: CategoriaFormDialogProps) {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const isEditMode = !!initialData;

    useEffect(() => {
        if (open) {
            if (isEditMode && initialData) {
                setNombre(initialData.nombre);
                setDescripcion(initialData.descripcion || "");
            } else {
                setNombre("");
                setDescripcion("");
            }
        }
    }, [open, isEditMode, initialData]);

    const handleSubmit = async () => {
        await onSubmit({ nombre, descripcion });
    };

    const isFormInvalid = () => {
        if (!nombre.trim() || !descripcion.trim()) {
            return true;
        }
        if (isEditMode) {
            return (
                nombre.trim() === initialData?.nombre &&
                descripcion.trim() === (initialData?.descripcion || "")
            );
        }
        return false;
    };

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isEditMode ? "Editar Categoría" : "Crear Nueva Categoría"}
            onSubmit={handleSubmit}
            loading={loading}
            submitText={isEditMode ? "Actualizar" : "Crear Categoría"}
            loadingText={isEditMode ? "Actualizando..." : "Creando..."}
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid()}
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
