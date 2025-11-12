"use client";

import React, { useState } from "react";
import { CreateProveedorDto } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";

interface CreateProveedorDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    handleCreate: (data: CreateProveedorDto) => Promise<void>;
}

export function CreateProveedorDialog({ open, onOpenChange, loading, handleCreate }: CreateProveedorDialogProps) {
    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [email, setEmail] = useState("");
    const [direccion, setDireccion] = useState("");

    const onCreate = async () => {
        await handleCreate({ nombre, telefono, email, direccion });
        setNombre("");
        setTelefono("");
        setEmail("");
        setDireccion("");
    };

    const isFormInvalid = !nombre.trim() || !telefono.trim() || !email.trim() || !direccion.trim();

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Crear Nuevo Proveedor"
            onSubmit={onCreate}
            loading={loading}
            submitText="Crear Proveedor"
            loadingText="Creando..."
            submitDisabled={isFormInvalid}
        >
            <FormInput
                id="name"
                label="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Proveedor S.A."
                disabled={loading}
            />
            <FormInput
                id="telefono"
                label="Teléfono"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Ej. 099123456"
                disabled={loading}
            />
            <FormInput
                id="email"
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ej. proveedor@email.com"
                disabled={loading}
            />
            <FormInput
                id="direccion"
                label="Dirección"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                placeholder="Ej. Av. 18 de Julio 1234"
                disabled={loading}
            />
        </FormDialog>
    );
}
