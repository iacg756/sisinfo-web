"use client";

import React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import { Pedido } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatBoliviaDate } from "@/lib/utils/date";

interface PedidoDetallesDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    pedido: Pedido | null;
}

export function PedidoDetallesDialog({ open, onOpenChange, pedido }: PedidoDetallesDialogProps) {
    if (!pedido) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Detalles del Pedido #{pedido.id}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 py-4">
                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Cliente</label>
                            <p className="text-base font-semibold">{pedido.cliente.nombre}</p>
                            <p className="text-sm text-muted-foreground">{pedido.cliente.email}</p>
                            <p className="text-sm text-muted-foreground">{pedido.cliente.telefono}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Estado</label>
                            <p className="text-base font-semibold capitalize">{pedido.estado.replace('_', ' ')}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Fecha de Creación</label>
                            <p className="text-base">{formatBoliviaDate(pedido.creado_en, "dd/MM/yyyy HH:mm")}</p>
                        </div>
                        {pedido.fecha_entrega_programada && (
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Fecha Programada</label>
                                <p className="text-base">{formatBoliviaDate(pedido.fecha_entrega_programada, "dd/MM/yyyy HH:mm")}</p>
                            </div>
                        )}
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Tipo de Entrega</label>
                            <p className="text-base capitalize">{pedido.tipo_entrega.replace('_', ' ')}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Método de Pago</label>
                            <p className="text-base capitalize">{(pedido.metodo_pago || '').replace('_', ' ')}</p>
                        </div>
                        {pedido.repartidor && (
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Repartidor Asignado</label>
                                <p className="text-base font-semibold">{pedido.repartidor.nombre}</p>
                            </div>
                        )}
                         {pedido.direccion_envio && (
                            <div className="col-span-2">
                                <label className="text-sm font-medium text-muted-foreground">Dirección de Envío</label>
                                <p className="text-base">{pedido.direccion_envio}</p>
                            </div>
                        )}
                        {pedido.notas && (
                            <div className="col-span-2">
                                <label className="text-sm font-medium text-muted-foreground">Notas</label>
                                <p className="text-base">{pedido.notas}</p>
                            </div>
                        )}
                         {(pedido.latitud && pedido.longitud) && (
                             <div className="col-span-2">
                                <label className="text-sm font-medium text-muted-foreground">Ubicación</label>
                                <div className="flex items-center gap-2">
                                    <p className="text-sm">{pedido.latitud}, {pedido.longitud}</p>
                                    <a 
                                        href={`https://www.google.com/maps/search/?api=1&query=${pedido.latitud},${pedido.longitud}`} 
                                        target="_blank" 
                                        rel="noreferrer"
                                        className="text-sm text-blue-600 hover:underline font-medium"
                                    >
                                        Ver en Mapa
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Products Section */}
                    <div className="space-y-3">
                        <label className="text-sm font-medium">Productos</label>
                        <div className="rounded-md border">
                            <div className="rounded-t-md grid grid-cols-[1fr_100px_120px_120px] gap-4 p-3 bg-muted/30 font-medium text-sm">
                                <div>Producto</div>
                                <div className="text-right">Cantidad</div>
                                <div className="text-right">Precio Unit.</div>
                                <div className="text-right">Subtotal</div>
                            </div>
                            <ScrollArea className="max-h-80">
                                {pedido.detalles?.map((detalle: any, index) => (
                                    <div
                                        key={index}
                                        className="grid grid-cols-[1fr_100px_120px_120px] gap-4 p-3 border-t items-center text-sm"
                                    >
                                        <div className="font-medium">{detalle.producto.nombre}</div>
                                        <div className="text-right">{detalle.cantidad}</div>
                                        <div className="text-right">Bs. {Number(detalle.precio_unitario_congelado || detalle.precioUnitarioCongelado).toFixed(2)}</div>
                                        <div className="text-right">Bs. {Number(detalle.cantidad * (detalle.precio_unitario_congelado || detalle.precioUnitarioCongelado)).toFixed(2)}</div>
                                    </div>
                                ))}
                            </ScrollArea>

                            {/* Totals Section */}
                            <div className="rounded-b-md border-t bg-muted/30 p-3 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Subtotal</span>
                                    <span>Bs. {Number(pedido.total_original || 0).toFixed(2)}</span>
                                </div>
                                {pedido.cupon && (
                                    <div className="flex justify-between text-sm text-green-600">
                                        <span>Cupón ({pedido.cupon.codigo})</span>
                                        <span>- Bs. {(Number(pedido.total_original || 0) - Number(pedido.total_con_descuento || 0)).toFixed(2)}</span>
                                    </div>
                                )}
                                {Number(pedido.costo_envio_calculado) > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span>Costo de Envío</span>
                                        <span>Bs. {Number(pedido.costo_envio_calculado).toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                                    <span>Total Final</span>
                                    <span>Bs. {Number(pedido.total_final).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}