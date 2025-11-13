import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Producto } from "@/types";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";

interface ProductoDetailDialogProps {
    producto: Producto | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}


export const ProductoDetailDialog: React.FC<ProductoDetailDialogProps> = ({
    producto,
    open,
    onOpenChange,
}) => {
    if (!producto) {
        return null;
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-5xl p-0 max-h-[95vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Left Column: Image */}
                    <div className="p-6 flex items-center justify-center">
                        <div className="border rounded-lg p-2 w-full">
                            <div className="relative aspect-square">
                                <Image
                                    src={producto.foto_url || "/placeholder.svg"}
                                    alt={producto.nombre}
                                    fill
                                    className="rounded-md object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Details & Actions */}
                    <div className="p-6 flex flex-col bg-secondary/30">
                        <DialogHeader className="mb-4">
                            <DialogTitle className="text-4xl font-bold">{producto.nombre}</DialogTitle>
                        </DialogHeader>

                        <div>
                            <h4 className="font-semibold text-lg mb-2">Descripción del Producto:</h4>
                            <DialogDescription className="text-lg text-muted-foreground overflow-y-auto">
                                {producto.descripcion || "No hay descripción disponible."}
                            </DialogDescription>
                        </div>

                        {/* Spacer */}
                        <div className="flex-grow" />

                        {/* Bottom Actions */}
                        <div className="mt-6 space-y-4">
                            <div className="text-left">
                                <p className="text-lg text-muted-foreground">
                                    <span className="text-primary">Categoría:</span> {producto.categoria.nombre}
                                </p>
                                <p className="text-4xl font-bold">Bs. {parseFloat(String(producto.precio)).toFixed(2)}</p>
                            </div>
                            <div className="flex justify-end items-center gap-2">
                                <Badge variant={producto.estado_disponibilidad === 'disponible' ? 'default' : 'secondary'} className="text-sm px-3 py-1">
                                    {producto.estado_disponibilidad === 'disponible' ? 'Disponible' : 'Agotado'}
                                </Badge>
                                <Button variant="outline" size="lg" onClick={() => onOpenChange(false)}>Cerrar</Button>
                                <Button size="lg">
                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                    Añadir al carrito
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
