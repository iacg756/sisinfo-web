import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Producto } from "@/types";
import { Minus, Plus, ShoppingCart } from "lucide-react";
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
    const [quantity, setQuantity] = useState(1);

    if (!producto) {
        return null;
    }

    const handleQuantityChange = (amount: number) => {
        setQuantity((prev) => Math.max(1, prev + amount));
    };

    const handleAddToCart = () => {
        // Implement add to cart logic here
        console.log(`Adding ${quantity} of ${producto.nombre} to cart.`);
        // Optionally close dialog or show a toast
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-4xl p-0 max-h-[90vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 bg-card text-card-foreground rounded-lg shadow-lg">
                    {/* Left Column: Image */}
                    <div className="p-4 md:p-6 flex items-center justify-center bg-muted/20 rounded-l-lg">
                        <div className="relative aspect-square w-full max-w-md">
                            <Image
                                src={producto.foto_url || "/placeholder.svg"}
                                alt={producto.nombre}
                                fill
                                className="rounded-lg object-contain"
                            />
                        </div>
                    </div>

                    {/* Right Column: Details & Actions */}
                    <div className="p-4 md:p-6 flex flex-col justify-between">
                        <div>
                            <DialogHeader className="mb-4">
                                <DialogTitle className="text-3xl md:text-4xl font-extrabold leading-tight">
                                    {producto.nombre}
                                </DialogTitle>
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-semibold">Categoría:</span> {producto.categoria.nombre}
                                </p>
                            </DialogHeader>

                            <Separator className="my-4" />

                            <div className="mb-4">
                                <h4 className="font-semibold text-lg mb-2">Descripción:</h4>
                                <DialogDescription className="text-base text-muted-foreground max-h-32 overflow-y-auto">
                                    {producto.descripcion || "No hay descripción disponible."}
                                </DialogDescription>
                            </div>

                            <Separator className="my-4" />

                            <div className="flex items-center justify-between mb-4">
                                <p className="text-4xl font-bold text-primary">
                                    Bs. {parseFloat(String(producto.precio)).toFixed(2)}
                                </p>
                                <Badge variant={producto.estado_disponibilidad === 'disponible' ? 'default' : 'secondary'}>
                                    {producto.estado_disponibilidad === 'disponible' ? 'Disponible' : 'Agotado'}
                                </Badge>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => handleQuantityChange(-1)}
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <Input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                                    className="w-20 text-center"
                                    min={1}
                                />
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => handleQuantityChange(1)}
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                            <Button className="w-full" onClick={handleAddToCart}>
                                <ShoppingCart className="mr-2 h-4 w-4" />
                                Añadir al carrito
                            </Button>
                            <Button variant="outline" className="w-full" onClick={() => onOpenChange(false)}>
                                Cerrar
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
