"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CreateUsuarioDto, Rol, UpdateUsuarioDto, Usuario } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";
import { FormSelect } from "@/components/shared/Form/FormSelect";

import { ImageUploadField } from "@/components/shared/Form/ImageUploadField";

type UsuarioFormData = Omit<CreateUsuarioDto, 'rolId'> & { rolId: number | null };

const initialState: UsuarioFormData = {
    nombre: "",
    email: "",
    password: "",
    ci: "",
    telefono: "",
    direccion: "",
    rolId: null,
    foto_url: "",
};

interface UsuarioFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit: (data: CreateUsuarioDto | UpdateUsuarioDto) => Promise<void>;
    initialData?: Usuario | null;
    roles: Rol[];
}

export function UsuarioFormDialog({
    open,
    onOpenChange,
    loading,
    onSubmit,
    initialData,
    roles,
}: UsuarioFormDialogProps) {
    const [formData, setFormData] = useState<UsuarioFormData>(initialState);

    const isEditMode = !!initialData;

    useEffect(() => {
        if (open) {
            if (isEditMode && initialData) {
                setFormData({
                    nombre: initialData.nombre,
                    email: initialData.email,
                    ci: initialData.ci,
                    telefono: initialData.telefono || "",
                    direccion: initialData.direccion || "",
                    rolId: initialData.rol.id,
                    password: "", // Password is not edited
                    foto_url: initialData.foto_url || "",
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

    const handleRoleChange = (value: string) => {
        setFormData(prev => ({ ...prev, rolId: parseInt(value) }));
    };

    const handleImageUpload = (url: string) => {
        setFormData(prev => ({ ...prev, foto_url: url }));
    };

    const handleSubmit = async () => {
        if (!formData.rolId) return;

        if (isEditMode) {
            const { nombre, email, ci, telefono, direccion, rolId, foto_url } = formData;
            const dataToSubmit: UpdateUsuarioDto = {
                nombre,
                email,
                ci,
                telefono,
                direccion,
                rolId,
                foto_url,
            };
            await onSubmit(dataToSubmit);
        } else {
            const dataToSubmit: CreateUsuarioDto = {
                ...formData,
                rolId: formData.rolId,
            };
            await onSubmit(dataToSubmit);
        }
    };

    const roleOptions = useMemo(() =>
        roles.map(r => ({ value: r.id.toString(), label: r.nombre })),
        [roles]
    );

    const isFormInvalid = () => {
        const { nombre, email, password, ci, telefono, direccion, rolId } = formData;
        if (!nombre.trim() || !email.trim() || !ci.trim() || !telefono.trim() || !direccion.trim() || !rolId) {
            return true;
        }
        if (!isEditMode && !password.trim()) {
            return true;
        }
        if (isEditMode) {
            return (
                nombre.trim() === initialData?.nombre &&
                email.trim() === initialData?.email &&
                ci.trim() === initialData?.ci &&
                telefono.trim() === (initialData?.telefono || "") &&
                direccion.trim() === (initialData?.direccion || "") &&
                rolId === initialData?.rol.id &&
                (formData.foto_url || "") === (initialData?.foto_url || "")
            );
        }
        return false;
    };

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isEditMode ? "Editar Usuario" : "Crear Nuevo Usuario"}
            onSubmit={handleSubmit}
            loading={loading}
            submitText={isEditMode ? "Actualizar" : "Crear Usuario"}
            loadingText={isEditMode ? "Actualizando..." : "Creando..."}
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid()}
        >
            <ImageUploadField id="foto_url" label="Foto de Perfil" value={formData.foto_url} onChange={handleImageUpload} disabled={loading} folder="mercado-lite/usuarios" />
            <FormInput id="nombre" label="Nombre" value={formData.nombre} onChange={handleChange} disabled={loading} />
            <FormInput id="email" label="Email" type="email" value={formData.email} onChange={handleChange}
                disabled={loading} />
            {!isEditMode && (
                <FormInput id="password" label="Contraseña" type="password" value={formData.password}
                    onChange={handleChange} disabled={loading} />
            )}
            <FormInput id="ci" label="CI" value={formData.ci} onChange={handleChange} disabled={loading} />
            <FormInput id="telefono" label="Teléfono" value={formData.telefono} onChange={handleChange}
                disabled={loading} />
            <FormInput id="direccion" label="Dirección" value={formData.direccion} onChange={handleChange}
                disabled={loading} />
            <FormSelect
                id="rolId"
                label="Rol"
                value={formData.rolId?.toString()}
                onValueChange={handleRoleChange}
                options={roleOptions}
                placeholder="Seleccione un rol"
                disabled={loading}
            />
        </FormDialog>
    );
}
