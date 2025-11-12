"use client";

import React, {useMemo, useState} from "react";
import {CreateLoteDto, Producto} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormInput} from "@/components/shared/Form/FormInput";
import {FormCombobox} from "@/components/shared/Form/FormCombobox";

interface CreateLoteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    productos: Producto[];
    loading: boolean;
    handleCreate: (data: CreateLoteDto) => Promise<void>;
}

export function CreateLoteDialog({
                                     open,
                                     onOpenChange,
                                     productos,
                                     loading,
                                     handleCreate
                                 }: CreateLoteDialogProps) {
    const [codigoLote, setCodigoLote] = useState("");
    const [cantidad, setCantidad] = useState("0");
    const [fechaVencimiento, setFechaVencimiento] = useState("");
    const [productoId, setProductoId] = useState<number | null>(null);

    const productoOptions = useMemo(() =>
            productos.map(p => ({value: p.id.toString(), label: p.nombre})),
        [productos]
    );

    const onCreate = async () => {
        if (productoId) {
            const fechaVencimientoDate = fechaVencimiento 
                ? new Date(fechaVencimiento + 'T12:00:00') 
                : undefined;
            
            await handleCreate({
                codigoLote,
                cantidad: parseInt(cantidad),
                producto_id: productoId,
                ...(fechaVencimientoDate && {fechaVencimiento: fechaVencimientoDate}),
            });
            setCodigoLote("");
            setCantidad("0");
            setFechaVencimiento("");
            setProductoId(null);
        }
    };

    const isFormInvalid = !productoId || !codigoLote.trim() || parseInt(cantidad) <= 0;

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Crear Nuevo Lote"
            onSubmit={onCreate}
            loading={loading}
            submitText="Crear Lote"
            loadingText="Creando..."
            submitDisabled={isFormInvalid}
        >
            <FormCombobox
                id="producto"
                label="Producto"
                options={productoOptions}
                value={productoId?.toString() ?? null}
                onSelect={(value) => setProductoId(Number(value))}
                selectText="Selecciona un producto..."
                searchPlaceholder="Buscar producto..."
                emptyText="No se encontró el producto."
                disabled={loading}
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
