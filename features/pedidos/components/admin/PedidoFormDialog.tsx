"use client"

import { Pedido, UpdatePedidoDto, Usuario } from "@/types";
import { useEffect, useMemo, useState } from "react";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormSelect } from "@/components/shared/Form/FormSelect";

interface PedidoFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit: (data: UpdatePedidoDto) => void;
    initialData: Pedido | null;
    repartidores: Usuario[];
}

type PedidoFormData = {
    repartidor_id?: number;
    estado?: 'pendiente' | 'en_camino' | 'entregado' | 'cancelado';
}

const initialState: PedidoFormData = {
    repartidor_id: undefined,
    estado: 'pendiente',
};

export function PedidoFormDialog({ open, onOpenChange, loading, onSubmit, initialData, repartidores }: PedidoFormDialogProps) {
    const [formData, setFormData] = useState<PedidoFormData>(initialState);

    const isEditMode = !!initialData;

    useEffect(() => {
        if (open) {
            if (isEditMode && initialData) {
                setFormData({
                    repartidor_id: initialData.repartidor?.id,
                    estado: initialData.estado,
                });
            } else {
                setFormData(initialState);
            }
        }
    }, [open, isEditMode, initialData]);

    const handleSelectChange = (id: keyof PedidoFormData, value: string) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleNumericSelectChange = (id: keyof PedidoFormData, value: string) => {
        setFormData(prev => ({ ...prev, [id]: parseInt(value) }));
    };

    const handleSubmit = async () => {
        onSubmit(formData);
    };

    const repartidorOptions = useMemo(() =>
        repartidores.map(r => ({ value: r.id.toString(), label: r.nombre })),
        [repartidores]
    );

    const estadoOptions = [
        { value: "pendiente", label: "Pendiente" },
        { value: "en_camino", label: "En Camino" },
        { value: "entregado", label: "Entregado" },
        { value: "cancelado", label: "Cancelado" },
    ];

    const isDirty = useMemo(() => {
        if (!initialData) return true; // Always dirty if creating
        return (
            formData.estado !== initialData.estado ||
            formData.repartidor_id !== initialData.repartidor?.id
        );
    }, [formData, initialData]);

    const isFinalized = initialData?.estado === 'cancelado' || initialData?.estado === 'entregado';

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isEditMode ? "Editar Pedido" : "Crear Pedido"}
            onSubmit={handleSubmit}
            loading={loading}
            submitText={isEditMode ? "Actualizar" : "Crear"}
            loadingText={isEditMode ? "Actualizando..." : "Creando..."}
            onCancel={() => onOpenChange(false)}
            submitDisabled={!isDirty || isFinalized}
        >
            <FormSelect
                id="estado"
                label="Estado"
                value={formData.estado}
                onValueChange={(value) => handleSelectChange("estado", value)}
                options={estadoOptions}
                placeholder="Selecciona un estado"
                disabled={loading || isFinalized}
            />
            <FormSelect
                id="repartidor_id"
                label="Repartidor"
                value={formData.repartidor_id?.toString()}
                onValueChange={(value) => handleNumericSelectChange("repartidor_id", value)}
                options={repartidorOptions}
                placeholder="Selecciona un repartidor"
                disabled={loading || isFinalized}
            />
        </FormDialog>
    );
}

