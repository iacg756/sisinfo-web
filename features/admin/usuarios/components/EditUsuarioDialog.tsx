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
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [ci, setCi] = useState('');
    const [telefono, setTelefono] = useState('');
    const [direccion, setDireccion] = useState('');
    const [rolId, setRolId] = useState<number | null>(null);

    const roleOptions = useMemo(() =>
        roles.map(r => ({ value: r.id.toString(), label: r.nombre })),
        [roles]
    );

    useEffect(() => {
        if (usuario) {
            setNombre(usuario.nombre);
            setEmail(usuario.email);
            setCi(usuario.ci);
            setTelefono(usuario.telefono || '');
            setDireccion(usuario.direccion || '');
            setRolId(usuario.rol.id);
        }
    }, [usuario]);

    const onUpdate = async () => {
        if (usuario && rolId) {
            await handleUpdate(usuario.id, {
                nombre,
                email,
                ci,
                telefono: telefono ? Number(telefono) : undefined,
                direccion,
                rolId,
            });
        }
    };

    const isFormInvalid = !nombre.trim() || !email.trim() || !ci.trim() || !telefono.trim() || !direccion.trim() || !rolId || (
        nombre.trim() === usuario?.nombre &&
        email.trim() === usuario?.email &&
        ci.trim() === usuario?.ci &&
        telefono.trim() === usuario?.telefono &&
        direccion.trim() === usuario?.direccion &&
        rolId === usuario?.rol.id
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
            <FormInput id="nombre" label="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} disabled={loading} />
            <FormInput id="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
            <FormInput id="ci" label="CI" value={ci} onChange={(e) => setCi(e.target.value)} disabled={loading} />
            <FormInput id="telefono" label="Teléfono" type="number" value={telefono} onChange={(e) => setTelefono(e.target.value)} disabled={loading} />
            <FormInput id="direccion" label="Dirección" value={direccion} onChange={(e) => setDireccion(e.target.value)} disabled={loading} />
            <FormSelect
                id="rolId"
                label="Rol"
                value={rolId?.toString()}
                onValueChange={(value) => setRolId(parseInt(value))}
                options={roleOptions}
                placeholder="Seleccione un rol"
                disabled={loading}
            />
        </FormDialog>
    );
}
