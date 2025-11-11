"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Rol, UpdateUsuarioDto, Usuario } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";
import { FormSelect } from "@/components/shared/Form/FormSelect";

interface EditUsuarioDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    usuario: Usuario | null;
    loading: boolean;
    roles: Rol[];
    handleUpdate: (id: number, data: UpdateUsuarioDto) => Promise<void>;
}

export function EditUsuarioDialog({ open, onOpenChange, usuario, loading, roles, handleUpdate }: EditUsuarioDialogProps) {
    const [formData, setFormData] = useState<UpdateUsuarioDto>({});

    const roleOptions = useMemo(() =>
        roles.map(r => ({ value: r.id.toString(), label: r.nombre })),
        [roles]
    );

    useEffect(() => {
        if (usuario) {
            setFormData({
                nombre: usuario.nombre,
                email: usuario.email,
                ci: usuario.ci,
                telefono: usuario.telefono,
                direccion: usuario.direccion,
                rolId: usuario.rol.id,
            });
        }
    }, [usuario]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleRoleChange = (value: string) => {
        setFormData(prev => ({ ...prev, rolId: parseInt(value) }));
    };

    const onUpdate = async () => {
        if (usuario) {
            await handleUpdate(usuario.id, formData);
        }
    };

    const isFormInvalid = !formData.nombre?.trim() || !formData.email?.trim() || !formData.ci?.trim() || !formData.telefono?.toString().trim() || !formData.direccion?.trim() || !formData.rolId || (
        formData.nombre.trim() === usuario?.nombre &&
        formData.email.trim() === usuario?.email &&
        formData.ci.trim() === usuario?.ci &&
        formData.telefono.toString().trim() === usuario?.telefono &&
        formData.direccion.trim() === usuario?.direccion &&
        formData.rolId === usuario?.rol.id
    );

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Editar Usuario"
            onSubmit={onUpdate}
            loading={loading}
            submitText="Actualizar"
            loadingText="Actualizando..."
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid}
        >
            <FormInput id="nombre" label="Nombre" value={formData.nombre || ''} onChange={handleChange} disabled={loading} />
            <FormInput id="email" label="Email" value={formData.email || ''} onChange={handleChange} disabled={loading} />
            <FormInput id="ci" label="CI" value={formData.ci || ''} onChange={handleChange} disabled={loading} />
            <FormInput id="telefono" label="Teléfono" value={formData.telefono?.toString() || ''} onChange={handleChange} disabled={loading} />
            <FormInput id="direccion" label="Dirección" value={formData.direccion || ''} onChange={handleChange} disabled={loading} />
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
