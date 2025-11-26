"use client";

import React from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import {Pedido} from "@/types";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import {Button} from "@/components/ui/button";

interface PedidoDetallesDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    pedido: Pedido | null;
}

export function PedidoDetallesDialog({open, onOpenChange, pedido}: PedidoDetallesDialogProps) {
    if (!pedido) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle>Detalles del Pedido #{pedido.id}</DialogTitle>
                    <DialogDescription>
                        Cliente: {pedido.cliente.nombre}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Producto</TableHead>
                                <TableHead>Cantidad</TableHead>
                                <TableHead>Precio Unitario</TableHead>
                                <TableHead>Subtotal</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pedido.detalles?.map((detalle) => (
                                <TableRow key={detalle.productoId}>
                                    <TableCell>{detalle.producto.nombre}</TableCell>
                                    <TableCell>{detalle.cantidad}</TableCell>
                                    <TableCell>Bs. {Number(detalle.precioUnitarioCongelado).toFixed(2)}</TableCell>
                                    <TableCell>Bs. {Number(detalle.cantidad * detalle.precioUnitarioCongelado).toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="flex justify-end font-bold">
                        Total: Bs. {Number(pedido.total_final).toFixed(2)}
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={() => onOpenChange(false)}>Cerrar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
