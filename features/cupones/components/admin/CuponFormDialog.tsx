"use client";

import React, { useEffect, useState } from "react";
import { Cupon_Descuento, CreateCuponDescuentoDto, UpdateCuponDescuentoDto } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface CuponFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit: (data: CreateCuponDescuentoDto | UpdateCuponDescuentoDto) => Promise<void>;
    initialData?: Cupon_Descuento | null;
}

export function CuponFormDialog({
    open,
    onOpenChange,
    loading,
    onSubmit,
    initialData,
}: CuponFormDialogProps) {
    const [codigo, setCodigo] = useState("");
    const [valor, setValor] = useState<number | "">("");
    const [esPorcentaje, setEsPorcentaje] = useState(false);
    const [fechaVencimiento, setFechaVencimiento] = useState("");
    const [usosDisponibles, setUsosDisponibles] = useState<number | "">("");

    const isEditMode = !!initialData;

    useEffect(() => {
        if (open) {
            if (isEditMode && initialData) {
                setCodigo(initialData.codigo);
                setValor(initialData.valor);
                setEsPorcentaje(initialData.es_porcentaje);
                // Format date for input type="date" (YYYY-MM-DD)
                if (initialData.fecha_vencimiento) {
                    const date = new Date(initialData.fecha_vencimiento);
                    setFechaVencimiento(date.toISOString().split('T')[0]);
                } else {
                    setFechaVencimiento("");
                }
                setUsosDisponibles(initialData.usos_disponibles ?? "");
            } else {
                setCodigo("");
                setValor("");
                setEsPorcentaje(false);
                setFechaVencimiento("");
                setUsosDisponibles("");
            }
        }
    }, [open, isEditMode, initialData]);

    const handleSubmit = async () => {
        const baseData = {
            codigo,
            valor: Number(valor),
            es_porcentaje: esPorcentaje,
            fecha_vencimiento: new Date(fechaVencimiento),
        };

        const data = usosDisponibles !== ""
            ? { ...baseData, usos_disponibles: Number(usosDisponibles) }
            : baseData;

        await onSubmit(data as CreateCuponDescuentoDto);
    };

    const isFormInvalid = () => {
        if (!codigo.trim() || valor === "" || !fechaVencimiento) {
            return true;
        }
        return false;
    };

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isEditMode ? "Editar Cupón" : "Crear Nuevo Cupón"}
            onSubmit={handleSubmit}
            loading={loading}
            submitText={isEditMode ? "Actualizar" : "Crear Cupón"}
            loadingText={isEditMode ? "Actualizando..." : "Creando..."}
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid()}
        >
            <FormInput
                id="codigo"
                label="Código"
                value={codigo}
                onChange={(e) => setCodigo(e.target.value)}
                placeholder="Ej. VERANO2024"
                disabled={loading}
            />
            <FormInput
                id="valor"
                label="Valor"
                type="number"
                value={valor}
                onChange={(e) => setValor(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="Ej. 10"
                disabled={loading}
            />

            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="es_porcentaje">
                    Es Porcentaje
                </Label>
                <div className="flex items-center space-x-2 col-span-3">
                    <Checkbox
                        id="es_porcentaje"
                        checked={esPorcentaje}
                        onCheckedChange={(checked) => setEsPorcentaje(checked as boolean)}
                        disabled={loading}
                    />
                    <label
                        htmlFor="es_porcentaje"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        {esPorcentaje ? "El valor es un porcentaje (%)" : "El valor es un monto fijo (Bs.)"}
                    </label>
                </div>
            </div>

            <FormInput
                id="fecha_vencimiento"
                label="Vencimiento"
                type="date"
                value={fechaVencimiento}
                onChange={(e) => setFechaVencimiento(e.target.value)}
                disabled={loading}
            />
            <FormInput
                id="usos_disponibles"
                label="Usos (Opcional)"
                type="number"
                value={usosDisponibles}
                onChange={(e) => setUsosDisponibles(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="Ej. 100"
                disabled={loading}
            />
        </FormDialog>
    );
}
