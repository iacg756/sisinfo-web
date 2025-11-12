"use client";

import React, {useEffect, useMemo, useState} from "react";
import {CreateUsuarioDto, Rol} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormInput} from "@/components/shared/Form/FormInput";
import {FormSelect} from "@/components/shared/Form/FormSelect";

interface CreateUsuarioDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    roles: Rol[];
    handleCreate: (data: CreateUsuarioDto) => Promise<void>;
}

const initialState: CreateUsuarioDto = {
    nombre: "",
    email: "",
    password: "",
    ci: "",
    telefono: "",
    direccion: "",
    rolId: undefined
};

export function CreateUsuarioDialog({open, onOpenChange, loading, roles, handleCreate}: CreateUsuarioDialogProps) {
    const [formData, setFormData] = useState<CreateUsuarioDto>(initialState);

    const roleOptions = useMemo(() =>
            roles.map(r => ({value: r.id.toString(), label: r.nombre})),
        [roles]
    );

    useEffect(() => {
        if (!open) {
            setFormData(initialState);
        }
    }, [open]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {id, value} = e.target;
        setFormData(prev => ({...prev, [id]: value}));
    };

    const handleRoleChange = (value: string) => {
        setFormData(prev => ({...prev, rolId: parseInt(value)}));
    };

    const onCreate = async () => {
        await handleCreate(formData);
    };

    const isFormInvalid = !formData.nombre.trim() || !formData.email.trim() || !formData.password.trim() || !formData.ci.trim() || !formData.telefono.trim() || !formData.direccion.trim() || formData.rolId === 0;

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Crear Nuevo Usuario"
            onSubmit={onCreate}
            loading={loading}
            submitText="Crear Usuario"
            loadingText="Creando..."
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid}
        >
            <FormInput id="nombre" label="Nombre" value={formData.nombre} onChange={handleChange} disabled={loading}/>
            <FormInput id="email" label="Email" type="email" value={formData.email} onChange={handleChange}
                       disabled={loading}/>
            <FormInput id="password" label="Contraseña" type="password" value={formData.password}
                       onChange={handleChange} disabled={loading}/>
            <FormInput id="ci" label="CI" value={formData.ci} onChange={handleChange} disabled={loading}/>
            <FormInput id="telefono" label="Teléfono" value={formData.telefono} onChange={handleChange}
                       disabled={loading}/>
            <FormInput id="direccion" label="Dirección" value={formData.direccion} onChange={handleChange}
                       disabled={loading}/>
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
