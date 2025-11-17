"use client";

import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {Button} from '@/components/ui/button';
import {Trash2, PlusCircle, MinusCircle} from 'lucide-react';
import {CartItem} from '../hooks/usePos';
import {ScrollArea} from '@/components/ui/scroll-area';

interface PosCartTableProps {
    cart: CartItem[];
    updateQuantity: (productId: number, newQuantity: number) => void;
    removeFromCart: (productId: number) => void;
}

export function PosCartTable({cart, updateQuantity, removeFromCart}: PosCartTableProps) {
    return (
        <ScrollArea className="h-[calc(100vh-400px)] rounded-md border">
            <Table>
                <TableHeader className="sticky top-0 bg-muted/30 z-10">
                    <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead className="w-[150px] text-center">Cantidad</TableHead>
                        <TableHead className="text-right">Precio Unit.</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {cart.length > 0 ? (
                        cart.map((item) => (
                            <TableRow key={item.producto.id}>
                                <TableCell className="font-medium">{item.producto.nombre}</TableCell>
                                <TableCell>
                                    <div className="flex items-center justify-center gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => updateQuantity(item.producto.id, item.cantidad - 1)}
                                        >
                                            <MinusCircle className="h-4 w-4"/>
                                        </Button>
                                        <span className="w-8 text-center">{item.cantidad}</span>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => updateQuantity(item.producto.id, item.cantidad + 1)}
                                            disabled={item.cantidad >= item.producto.stock}
                                        >
                                            <PlusCircle className="h-4 w-4"/>
                                        </Button>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    Bs. {parseFloat(String(item.precioUnitarioCongelado)).toFixed(2)}
                                </TableCell>
                                <TableCell className="text-right">
                                    Bs. {(item.precioUnitarioCongelado * item.cantidad).toFixed(2)}
                                </TableCell>
                                <TableCell>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => removeFromCart(item.producto.id)}
                                    >
                                        <Trash2 className="h-4 w-4 text-destructive"/>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                                El carrito está vacío. Busca un producto para comenzar.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </ScrollArea>
    );
}
