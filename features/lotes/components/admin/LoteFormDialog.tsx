"use client";

import React, {useEffect, useMemo, useState} from "react";
import {CreateLoteDto, Lote, Producto, UpdateLoteDto} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormInput} from "@/components/shared/Form/FormInput";
import {FormCombobox} from "@/components/shared/Form/FormCombobox";

type LoteFormData = {
    codigoLote: string;
    cantidad: string;
    fechaVencimiento: string;
    producto_id: number | null;
};

const initialState: LoteFormData = {
    codigoLote: "",
    cantidad: "0",
    fechaVencimiento: "",
    producto_id: null,
};

interface LoteFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit: (data: CreateLoteDto | UpdateLoteDto) => Promise<void>;
    initialData?: Lote | null;
    productos: Producto[];
}

export function LoteFormDialog({
    open,
    onOpenChange,
    loading,
    onSubmit,
    initialData,
    productos,
}: LoteFormDialogProps) {
    const [formData, setFormData] = useState<LoteFormData>(initialState);

    const isEditMode = !!initialData;

    useEffect(() => {
        if (open) {
            if (isEditMode && initialData) {
                const formattedDate = initialData.fechaVencimiento
                    ? new Date(initialData.fechaVencimiento).toISOString().split('T')[0]
                    : "";
                setFormData({
                    codigoLote: initialData.codigoLote,
                    cantidad: String(initialData.cantidad),
                    fechaVencimiento: formattedDate,
                    producto_id: initialData.producto.id,
                });
            } else {
                setFormData(initialState);
            }
        }
    }, [open, isEditMode, initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {id, value} = e.target;
        setFormData(prev => ({...prev, [id]: value}));
    };

    const handleProductChange = (value: string) => {
        setFormData(prev => ({...prev, producto_id: Number(value)}));
    };

    const handleSubmit = async () => {
        if (formData.producto_id) {
            const fechaVencimientoDate = formData.fechaVencimiento
                ? new Date(formData.fechaVencimiento + 'T12:00:00')
                : undefined;

            const dataToSubmit: Partial<CreateLoteDto & UpdateLoteDto> = {
                codigoLote: formData.codigoLote,
                cantidad: parseInt(formData.cantidad),
                producto_id: formData.producto_id,
            };

            if (fechaVencimientoDate) {
                dataToSubmit.fechaVencimiento = fechaVencimientoDate;
            }

            await onSubmit(dataToSubmit as CreateLoteDto | UpdateLoteDto);
        }
    };

    const productoOptions = useMemo(() =>
        productos.map(p => ({value: p.id.toString(), label: p.nombre})),
        [productos]
    );

    const isFormInvalid = () => {
        const {codigoLote, cantidad, producto_id} = formData;
        if (!codigoLote.trim() || parseInt(cantidad) <= 0 || !producto_id) {
            return true;
        }
        if (isEditMode) {
            const originalDate = initialData?.fechaVencimiento
                ? new Date(initialData.fechaVencimiento).toISOString().split('T')[0]
                : "";
            return (
                codigoLote.trim() === initialData?.codigoLote &&
                parseInt(cantidad) === initialData?.cantidad &&
                formData.fechaVencimiento === originalDate &&
                producto_id === initialData?.producto.id
            );
        }
        return false;
    };

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isEditMode ? "Editar Lote" : "Crear Nuevo Lote"}
            onSubmit={handleSubmit}
            loading={loading}
            submitText={isEditMode ? "Actualizar" : "Crear Lote"}
            loadingText={isEditMode ? "Actualizando..." : "Creando..."}
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid()}
        >
            <FormCombobox
                id="producto_id"
                label="Producto"
                options={productoOptions}
                value={formData.producto_id?.toString() ?? null}
                onSelect={handleProductChange}
                selectText="Selecciona un producto..."
                searchPlaceholder="Buscar producto..."
                emptyText="No se encontró el producto."
                disabled={loading}
            />
            <FormInput id="codigoLote" label="Código de Lote" value={formData.codigoLote} onChange={handleChange} placeholder="Ej. LOTE-001" disabled={loading}/>
            <FormInput id="cantidad" label="Cantidad" type="number" value={formData.cantidad} onChange={handleChange} disabled={loading}/>
            <FormInput id="fechaVencimiento" label="Fecha Vencimiento" type="date" value={formData.fechaVencimiento} onChange={handleChange} disabled={loading}/>
        </FormDialog>
    );
}
