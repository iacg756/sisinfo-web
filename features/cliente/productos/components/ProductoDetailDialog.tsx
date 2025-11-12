import React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Producto } from "@/types";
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
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>{producto.nombre}</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                    <div className="flex items-center justify-center">
                        <Image
                            src={producto.foto_url || "/placeholder.svg"}
                            alt={producto.nombre}
                            width={300}
                            height={300}
                            className="rounded-lg object-cover"
                        />
                    </div>
                    <div className="flex flex-col">
                        <DialogDescription className="mb-4 text-base">
                            {producto.descripcion}
                        </DialogDescription>
                        <div className="flex-grow flex flex-col items-center justify-center">
                            <div className="text-3xl font-bold my-4">
                                ${parseFloat(String(producto.precio)).toFixed(2)}
                            </div>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cerrar</Button>
                    <Button>Añadir al carrito</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
