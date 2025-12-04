"use client";

import React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import { Devolucion } from "@/types";
import { formatBoliviaDate } from "@/lib/utils/date";
import { Badge } from "@/components/ui/badge";

interface DevolucionDetallesDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    devolucion: Devolucion | null;
}

export function DevolucionDetallesDialog({ open, onOpenChange, devolucion }: DevolucionDetallesDialogProps) {
    if (!devolucion) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Detalles de la Devolución #{devolucion.id}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Estado</label>
                            <div className="mt-1">
                                <Badge variant={devolucion.estado === 'aprobado' ? 'default' : devolucion.estado === 'rechazado' ? 'destructive' : 'outline'} className="capitalize">
                                    {devolucion.estado}
                                </Badge>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Fecha</label>
                            <p className="text-base">{formatBoliviaDate(devolucion.fecha, "dd/MM/yyyy HH:mm")}</p>
                        </div>
                        <div className="col-span-2">
                            <label className="text-sm font-medium text-muted-foreground">Motivo</label>
                            <p className="text-base mt-1 p-2 bg-muted rounded-md">{devolucion.motivo || "Sin motivo especificado"}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Estado del Stock</label>
                            <p className="text-base capitalize">{devolucion.estadoStockDevuelto?.replace('_', ' ')}</p>
                        </div>
                        {devolucion.pedido && (
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Pedido Asociado</label>
                                <p className="text-base">#{devolucion.pedido.id}</p>
                            </div>
                        )}
                        {devolucion.ventaPos && (
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Venta POS Asociada</label>
                                <p className="text-base">#{devolucion.ventaPos.id}</p>
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
