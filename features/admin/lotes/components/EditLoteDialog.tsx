"use client";

import React, { useEffect, useState } from "react";
import { Lote, UpdateLoteDto } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";

interface EditLoteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    lote: Lote | null;
    loading: boolean;
    handleUpdate: (id: number, data: UpdateLoteDto) => Promise<void>;
}

export function EditLoteDialog({
    open,
    onOpenChange,
    lote,
    loading,
    handleUpdate
}: EditLoteDialogProps) {
    const [codigoLote, setCodigoLote] = useState("");
    const [cantidad, setCantidad] = useState("0");
    const [fechaVencimiento, setFechaVencimiento] = useState("");

    useEffect(() => {
        if (lote) {
            setCodigoLote(lote.codigoLote);
            setCantidad(String(lote.cantidad));
            setFechaVencimiento(lote.fechaVencimiento ? new Date(lote.fechaVencimiento).toISOString().split('T')[0] : "");
        }
    }, [lote]);

    const onUpdate = async () => {
        if (lote) {
            await handleUpdate(lote.id, {
                codigoLote,
                cantidad: parseInt(cantidad),
                ...(fechaVencimiento && { fechaVencimiento: new Date(fechaVencimiento) }),
            });
        }
    };

    const getOriginalFechaVencimiento = () => lote?.fechaVencimiento ? new Date(lote.fechaVencimiento).toISOString().split('T')[0] : "";

    const isFormInvalid = !codigoLote.trim() || parseInt(cantidad) <= 0 || (
        codigoLote.trim() === lote?.codigoLote &&
        parseInt(cantidad) === lote?.cantidad &&
        fechaVencimiento === getOriginalFechaVencimiento()
    );

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Editar Lote"
            onSubmit={onUpdate}
            loading={loading}
            submitText="Actualizar Lote"
            loadingText="Actualizando..."
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid}
        >
            <FormInput
                id="producto"
                label="Producto"
                value={lote?.producto.nombre || ''}
                disabled
            />
            <FormInput
                id="codigoLote"
                label="Código de Lote"
                value={codigoLote}
                onChange={(e) => setCodigoLote(e.target.value)}
                placeholder="Ej. LOTE-001"
                disabled={loading}
            />
            <FormInput
                id="cantidad"
                label="Cantidad"
                type="number"
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                disabled={loading}
            />
            <FormInput
                id="fechaVencimiento"
                label="Fecha Vencimiento"
                type="date"
                value={fechaVencimiento}
                onChange={(e) => setFechaVencimiento(e.target.value)}
                disabled={loading}
            />
        </FormDialog>
    );
}
