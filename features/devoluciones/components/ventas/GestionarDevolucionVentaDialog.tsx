"use client";

import React, { useEffect, useState } from "react";
import { Venta_POS, CreateDevolucionDto } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormSelect } from "@/components/shared/Form/FormSelect";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useDevoluciones } from "../../hooks/useDevoluciones";
import { useToast } from "@/hooks/use-toast";

interface GestionarDevolucionVentaDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    venta: Venta_POS | null;
    onSuccess: () => void;
}

const estadoStockOptions = [
    { value: "buen_estado", label: "Buen Estado" },
    { value: "roto", label: "Roto" },
    { value: "vencido", label: "Vencido" },
];

export function GestionarDevolucionVentaDialog({
    open,
    onOpenChange,
    venta,
    onSuccess,
}: GestionarDevolucionVentaDialogProps) {
    const { createDevolucion, loading } = useDevoluciones();
    const { toast } = useToast();
    const [motivo, setMotivo] = useState("");
    const [estadoStock, setEstadoStock] = useState<CreateDevolucionDto['estadoStockDevuelto']>('buen_estado');

    useEffect(() => {
        if (open) {
            setMotivo("");
            setEstadoStock("buen_estado");
        }
    }, [open]);

    const handleSubmit = async () => {
        if (!venta) return;

        const data: CreateDevolucionDto = {
            venta_pos_id: venta.id,
            motivo: motivo,
            estado: 'pendiente',
            estadoStockDevuelto: estadoStock,
        };

        try {
            await createDevolucion(data);
            toast({
                title: "Solicitud de Devolución Creada",
                description: "La solicitud ha sido enviada y está pendiente de aprobación.",
            });
            onSuccess();
            onOpenChange(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || "Error al crear la solicitud de devolución.";
            toast({
                title: "Error",
                description: errorMessage,
                variant: "destructive",
            });
        }
    };

    const isFormInvalid = !motivo.trim();

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={`Gestionar Devolución para Venta #${venta?.id}`}
            onSubmit={handleSubmit}
            loading={loading}
            submitText="Crear Solicitud de Devolución"
            loadingText="Creando Solicitud..."
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid || loading}
        >
            <div className="space-y-4">
                <div className="grid w-full gap-1.5">
                    <Label htmlFor="motivo">Motivo de la Devolución</Label>
                    <Textarea
                        id="motivo"
                        placeholder="Describe el motivo de la devolución..."
                        value={motivo}
                        onChange={(e) => setMotivo(e.target.value)}
                        disabled={loading}
                    />
                </div>
                <FormSelect
                    id="estadoStock"
                    label="Estado del Stock Devuelto"
                    value={estadoStock}
                    onValueChange={(value) => setEstadoStock(value as CreateDevolucionDto['estadoStockDevuelto'])}
                    options={estadoStockOptions}
                    placeholder="Selecciona el estado del stock"
                    disabled={loading}
                />
                <div className="text-sm text-muted-foreground p-3 bg-muted/50 rounded-md border">
                    <p>
                        Al crear esta solicitud, se generará una devolución con estado <strong>pendiente</strong>.
                        El administrador será notificado para aprobar o rechazar la solicitud y gestionar la reposición del stock si corresponde.
                    </p>
                </div>
            </div>
        </FormDialog>
    );
}
