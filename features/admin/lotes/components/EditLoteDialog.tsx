"use client";

import React, {useEffect, useMemo, useState} from "react";
import {Lote, Producto, UpdateLoteDto} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormInput} from "@/components/shared/Form/FormInput";
import {FormCombobox} from "@/components/shared/Form/FormCombobox";

interface EditLoteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    lote: Lote | null;
    productos: Producto[];
    loading: boolean;
    handleUpdate: (id: number, data: UpdateLoteDto) => Promise<void>;
}

export function EditLoteDialog({
                                   open,
                                   onOpenChange,
                                   lote,
                                   productos,
                                   loading,
                                   handleUpdate
                               }: EditLoteDialogProps) {
    const [codigoLote, setCodigoLote] = useState("");
    const [cantidad, setCantidad] = useState("0");
    const [fechaVencimiento, setFechaVencimiento] = useState("");
    const [productoId, setProductoId] = useState<number | null>(null);
    const productoOptions = useMemo(() =>
            productos.map(p => ({value: p.id.toString(), label: p.nombre})),
        [productos]
    );

    useEffect(() => {
        if (lote) {
            setCodigoLote(lote.codigoLote);
            setCantidad(String(lote.cantidad));
            setFechaVencimiento(lote.fechaVencimiento ? new Date(lote.fechaVencimiento) : "");
            setProductoId(lote.producto.id)
        }
    }, [lote]);

    const onUpdate = async () => {
        if (lote) {
            await handleUpdate(lote.id, {
                codigoLote,
                cantidad: parseInt(cantidad),
                ...(fechaVencimiento && {fechaVencimiento: new Date(fechaVencimiento)}),
                producto_id: productoId
            });
        }
    };

    const getOriginalFechaVencimiento = () => lote?.fechaVencimiento ? new Date(lote.fechaVencimiento) : "";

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
