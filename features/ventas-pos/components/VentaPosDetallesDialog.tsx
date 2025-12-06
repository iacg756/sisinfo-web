"use client";

import React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import { Venta_POS } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatBoliviaDate } from "@/lib/utils/date";

interface VentaPosDetallesDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    venta: Venta_POS | null;
}

export function VentaPosDetallesDialog({ open, onOpenChange, venta }: VentaPosDetallesDialogProps) {
    if (!venta) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Detalles de la Venta #{venta.id}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 py-4">
                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Vendedor</label>
                            <p className="text-base font-semibold">{venta.vendedor.nombre}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Fecha</label>
                            <p className="text-base">{formatBoliviaDate(venta.creadoEn, "dd/MM/yyyy HH:mm")}</p>
                        </div>
                    </div>

                    {/* Products Section */}
                    <div className="space-y-3">
                        <label className="text-sm font-medium">Productos Vendidos</label>
                        <div className="rounded-md border">
                            <div className="rounded-t-md grid grid-cols-[1fr_100px_120px_120px] gap-4 p-3 bg-muted/30 font-medium text-sm">
                                <div>Producto</div>
                                <div className="text-right">Cantidad</div>
                                <div className="text-right">Precio Unit.</div>
                                <div className="text-right">Subtotal</div>
                            </div>
                            <ScrollArea className="max-h-60">
                                {venta.detalles?.map((detalle, index) => (
                                    <div
                                        key={index}
                                        className="grid grid-cols-[1fr_100px_120px_120px] gap-4 p-3 border-t items-center text-sm"
                                    >
                                        <div className="font-medium">{detalle.producto.nombre}</div>
                                        <div className="text-right">{detalle.cantidad}</div>
                                        <div className="text-right">Bs. {Number(detalle.precioUnitarioCongelado).toFixed(2)}</div>
                                        <div className="text-right">Bs. {Number(detalle.cantidad * detalle.precioUnitarioCongelado).toFixed(2)}</div>
                                    </div>
                                ))}
                            </ScrollArea>

                            {/* Totals Section */}
                            <div className="rounded-b-md border-t bg-muted/30 p-3">
                                <div className="flex justify-between font-bold text-base">
                                    <span>Total Venta</span>
                                    <span>Bs. {Number(venta.total).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}