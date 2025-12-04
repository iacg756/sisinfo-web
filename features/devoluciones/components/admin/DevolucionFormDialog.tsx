"use client"

import { Devolucion } from "@/types";
import { useEffect, useMemo, useState } from "react";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormSelect } from "@/components/shared/Form/FormSelect";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface DevolucionFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit: (data: Partial<Devolucion>) => void;
    initialData: Devolucion | null;
}

type DevolucionFormData = {
    estado?: 'pendiente' | 'aprobado' | 'rechazado';
    estadoStockDevuelto?: 'buen_estado' | 'roto' | 'vencido';
    motivo?: string;
}

const initialState: DevolucionFormData = {
    estado: 'pendiente',
    estadoStockDevuelto: 'buen_estado',
    motivo: '',
};

export function DevolucionFormDialog({ open, onOpenChange, loading, onSubmit, initialData }: DevolucionFormDialogProps) {
    const [formData, setFormData] = useState<DevolucionFormData>(initialState);

    useEffect(() => {
        if (open) {
            if (initialData) {
                setFormData({
                    estado: initialData.estado,
                    estadoStockDevuelto: initialData.estadoStockDevuelto,
                    motivo: initialData.motivo || '',
                });
            } else {
                setFormData(initialState);
            }
        }
    }, [open, initialData]);

    const handleSelectChange = (id: keyof DevolucionFormData, value: string) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, motivo: e.target.value }));
    };

    const handleSubmit = async () => {
        onSubmit(formData);
    };

    const estadoOptions = [
        { value: "pendiente", label: "Pendiente" },
        { value: "aprobado", label: "Aprobado" },
        { value: "rechazado", label: "Rechazado" },
    ];

    const estadoStockOptions = [
        { value: "buen_estado", label: "Buen Estado" },
        { value: "roto", label: "Roto" },
        { value: "vencido", label: "Vencido" },
    ];

    const isDirty = useMemo(() => {
        if (!initialData) return false;
        return (
            formData.estado !== initialData.estado ||
            formData.estadoStockDevuelto !== initialData.estadoStockDevuelto ||
            formData.motivo !== (initialData.motivo || '')
        );
    }, [formData, initialData]);

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Editar Devolución"
            onSubmit={handleSubmit}
            loading={loading}
            submitText="Actualizar"
            loadingText="Actualizando..."
            onCancel={() => onOpenChange(false)}
            submitDisabled={!isDirty}
        >
            <FormSelect
                id="estado"
                label="Estado"
                value={formData.estado}
                onValueChange={(value) => handleSelectChange("estado", value)}
                options={estadoOptions}
                placeholder="Selecciona un estado"
                disabled={loading}
            />
            <FormSelect
                id="estadoStockDevuelto"
                label="Estado del Stock"
                value={formData.estadoStockDevuelto}
                onValueChange={(value) => handleSelectChange("estadoStockDevuelto", value)}
                options={estadoStockOptions}
                placeholder="Selecciona el estado del stock"
                disabled={loading}
            />
            <div className="grid w-full gap-1.5">
                <Label htmlFor="motivo">Motivo</Label>
                <Textarea
                    id="motivo"
                    placeholder="Escribe el motivo de la devolución..."
                    value={formData.motivo}
                    onChange={handleTextChange}
                    disabled={loading}
                />
            </div>
        </FormDialog>
    );
}
