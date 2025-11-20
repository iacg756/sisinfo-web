"use client";

import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Detalle_Carrito } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ImageIcon, Trash2 } from 'lucide-react';
import Image from "next/image";

interface CarritoCartTableProps {
    cart: Detalle_Carrito[];
    updateQuantity: (detalleId: number, newQuantity: number) => void;
    removeFromCart: (detalleId: number) => void;
}

export function CarritoCartTable({ cart, updateQuantity, removeFromCart }: CarritoCartTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[80px]">Imagen</TableHead>
                    <TableHead>Producto</TableHead>
                    <TableHead className="w-[120px]">Cantidad</TableHead>
                    <TableHead className="text-right">Precio Unit.</TableHead>
                    <TableHead className="text-right">Subtotal</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {cart.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={6} className="text-center h-24">
                            El carrito está vacío.
                        </TableCell>
                    </TableRow>
                ) : (
                    cart.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell>
                                {item.producto.foto_url ? (
                                    <Image
                                        src={item.producto.foto_url}
                                        alt={item.producto.nombre}
                                        width={80}
                                        height={80}
                                        className="rounded-md object-cover border"
                                    />
                                ) : (
                                    <div className="w-20 h-20 rounded-md border bg-muted flex items-center justify-center">
                                        <ImageIcon className="h-1/3 w-1/3 text-muted-foreground" />
                                    </div>
                                )}
                            </TableCell>
                            <TableCell className="font-medium">{item.producto.nombre}</TableCell>
                            <TableCell>
                                <Input
                                    type="number"
                                    value={item.cantidad}
                                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10) || 0)}
                                    min="1"
                                    max={item.producto.stock}
                                    className="w-24"
                                />
                            </TableCell>
                            <TableCell className="text-right font-mono">
                                Bs. {Number(item.producto.precio).toFixed(2)}
                            </TableCell>
                            <TableCell className="text-right font-mono">
                                Bs. {(item.producto.precio * item.cantidad).toFixed(2)}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                                    <Trash2 className="h-4 w-4 " />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    );
}
