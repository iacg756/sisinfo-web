"use client";

import React, {useEffect, useState} from "react";
import {Proveedor, UpdateProveedorDto} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormInput} from "@/components/shared/Form/FormInput";

interface EditProveedorDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    proveedor: Proveedor | null;
    loading: boolean;
    handleUpdate: (id: number, data: UpdateProveedorDto) => Promise<void>;
}

export function EditProveedorDialog({open, onOpenChange, proveedor, loading, handleUpdate}: EditProveedorDialogProps) {
    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [email, setEmail] = useState("");
    const [direccion, setDireccion] = useState("");

    useEffect(() => {
        if (proveedor) {
            setNombre(proveedor.nombre);
            setTelefono(proveedor.telefono || "");
            setEmail(proveedor.email || "");
            setDireccion(proveedor.direccion || "");
        }
    }, [proveedor]);

    const onUpdate = async () => {
        if (proveedor) {
            await handleUpdate(proveedor.id, {nombre, telefono, email, direccion});
        }
    };

    const isFormInvalid = !nombre.trim() || !telefono.trim() || !email.trim() || !direccion.trim() || (nombre.trim() === proveedor?.nombre && telefono.trim() === (proveedor?.telefono || "") && email.trim() === (proveedor?.email || "") && direccion.trim() === (proveedor?.direccion || ""));
    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Editar Proveedor"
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
                id="edit-telefono"
                label="Teléfono"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                disabled={loading}
            />
            <FormInput
                id="edit-email"
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
            />
            <FormInput
                id="edit-direccion"
                label="Dirección"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                disabled={loading}
            />
        </FormDialog>
    );
}
