"use client";

import React, {useEffect, useState} from "react";
import {Lote, UpdateLoteDto} from "@/types";
import {Button} from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";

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
    const [cantidad, setCantidad] = useState(0);
    const [fechaVencimiento, setFechaVencimiento] = useState("");

    useEffect(() => {
        if (lote) {
            setCodigoLote(lote.codigoLote);
            setCantidad(lote.cantidad);
            setFechaVencimiento(lote.fechaVencimiento ? new Date(lote.fechaVencimiento).toISOString().split('T')[0] : "");
        }
    }, [lote]);

    const onUpdate = async () => {
        if (lote) {
            await handleUpdate(lote.id, {
                codigoLote,
                cantidad,
                ...(fechaVencimiento && {fechaVencimiento: new Date(fechaVencimiento)}),
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Editar Lote</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="producto" className="text-right">
                            Producto
                        </Label>
                        <Input
                            id="producto"
                            value={lote?.producto.nombre || ''}
                            className="col-span-3"
                            disabled
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="codigoLote" className="text-right">
                            Código de Lote
                        </Label>
                        <Input
                            id="codigoLote"
                            value={codigoLote}
                            onChange={(e) => setCodigoLote(e.target.value)}
                            className="col-span-3"
                            placeholder="Ej. LOTE-001"
                            disabled={loading}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="cantidad" className="text-right">
                            Cantidad
                        </Label>
                        <Input
                            id="cantidad"
                            type="number"
                            value={cantidad}
                            onChange={(e) => setCantidad(Number(e.target.value))}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="fechaVencimiento" className="text-right">
                            Fecha Vencimiento
                        </Label>
                        <Input
                            id="fechaVencimiento"
                            type="date"
                            value={fechaVencimiento}
                            onChange={(e) => setFechaVencimiento(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button onClick={onUpdate} disabled={loading}>
                        {loading ? "Actualizando..." : "Actualizar Lote"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
