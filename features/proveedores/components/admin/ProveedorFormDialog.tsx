"use client";

import React, { useEffect, useState } from "react";
import { CreateProveedorDto, Proveedor, UpdateProveedorDto } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";

type ProveedorFormData = {
    nombre: string;
    telefono: string;
    email: string;
    direccion: string;
};

const initialState: ProveedorFormData = {
    nombre: "",
    telefono: "",
    email: "",
    direccion: "",
};

interface ProveedorFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit: (data: CreateProveedorDto | UpdateProveedorDto) => Promise<void>;
    initialData?: Proveedor | null;
}

export function ProveedorFormDialog({
    open,
    onOpenChange,
    loading,
    onSubmit,
    initialData,
}: ProveedorFormDialogProps) {
    const [formData, setFormData] = useState<ProveedorFormData>(initialState);

    const isEditMode = !!initialData;

    useEffect(() => {
        if (open) {
            if (isEditMode && initialData) {
                setFormData({
                    nombre: initialData.nombre,
                    telefono: initialData.telefono || "",
                    email: initialData.email || "",
                    direccion: initialData.direccion || "",
                });
            } else {
                setFormData(initialState);
            }
        }
    }, [open, isEditMode, initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async () => {
        await onSubmit(formData);
    };

    const isFormInvalid = () => {
        const { nombre, telefono, email, direccion } = formData;
        if (!nombre.trim() || !telefono.trim() || !email.trim() || !direccion.trim()) {
            return true;
        }
        if (isEditMode) {
            return (
                nombre.trim() === initialData?.nombre &&
                telefono.trim() === (initialData?.telefono || "") &&
                email.trim() === (initialData?.email || "") &&
                direccion.trim() === (initialData?.direccion || "")
            );
        }
        return false;
    };

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isEditMode ? "Editar Proveedor" : "Crear Nuevo Proveedor"}
            onSubmit={handleSubmit}
            loading={loading}
            submitText={isEditMode ? "Actualizar" : "Crear Proveedor"}
            loadingText={isEditMode ? "Actualizando..." : "Creando..."}
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid()}
        >
            <FormInput id="nombre" label="Nombre" value={formData.nombre} onChange={handleChange} placeholder="Ej. Proveedor S.A." disabled={loading} />
            <FormInput id="telefono" label="Teléfono" value={formData.telefono} onChange={handleChange} placeholder="Ej. 099123456" disabled={loading} />
            <FormInput id="email" label="Email" type="email" value={formData.email} onChange={handleChange} placeholder="Ej. proveedor@email.com" disabled={loading} />
            <FormInput id="direccion" label="Dirección" value={formData.direccion} onChange={handleChange} placeholder="Ej. Av. 18 de Julio 1234" disabled={loading} />
        </FormDialog>
    );
}
