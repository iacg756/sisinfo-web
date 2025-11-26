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
import { ImageIcon, Minus, Plus, ShoppingCart } from "lucide-react";
import Image from "next/image";

interface ProductoDetailDialogProps {
    producto: Producto | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddToCart: (producto: Producto, quantity: number) => void;
    isAuthenticated: boolean;
}

export const ProductoDetailDialog: React.FC<ProductoDetailDialogProps> = ({
    producto,
    open,
    onOpenChange,
    onAddToCart,
    isAuthenticated,
}) => {
    const [quantity, setQuantity] = useState(1);

    // Reset quantity when dialog opens or product changes
    React.useEffect(() => {
        if (open) {
            setQuantity(1);
        }
    }, [open, producto]);

    if (!producto) {
        return null;
    }

    const handleQuantityChange = (amount: number) => {
        setQuantity((prev) => {
            const newQuantity = prev + amount;
            if (newQuantity < 1) return 1;
            if (newQuantity > producto.stock) return producto.stock;
            return newQuantity;
        });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        if (value < 1) {
            setQuantity(1);
        } else if (value > producto.stock) {
            setQuantity(producto.stock);
        } else {
            setQuantity(value);
        }
    };

    const handleAddToCart = () => {
        onAddToCart(producto, quantity);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-4xl p-0 max-h-[90vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 bg-card text-card-foreground rounded-lg shadow-lg">
                    {/* Left Column: Image */}
                    <div className="flex items-center justify-center bg-muted/20 rounded-l-lg">
                        <div className="relative aspect-square w-full max-w-md">
                            {producto.foto_url ? (
                                <Image
                                    src={producto.foto_url}
                                    alt={producto.nombre}
                                    fill
                                    className="rounded-md object-cover border"
                                />
                            ) : (
                                <div className="w-full h-full rounded-md flex items-center justify-center">
                                    <ImageIcon className="text-muted-foreground h-1/3 w-1/3" />
                                </div>
                            )}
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
                                <Badge variant={producto.stock > 0 ? 'default' : 'destructive'}>
                                    {producto.stock > 0 ? `Disponible (${producto.stock})` : 'Agotado'}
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
                                    onChange={handleInputChange}
                                    className="w-20 text-center"
                                    min={1}
                                    max={producto.stock}
                                />
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => handleQuantityChange(1)}
                                    disabled={quantity >= producto.stock}
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                            {isAuthenticated ? (
                                <Button className="w-full" onClick={handleAddToCart} disabled={producto.stock === 0}>
                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                    Añadir al carrito
                                </Button>
                            ) : (
                                <div className="text-center p-4 border border-dashed rounded-md">
                                    <p className="text-sm text-muted-foreground mb-2">
                                        Inicia sesión para añadir productos al carrito
                                    </p>
                                    <Button variant="secondary" className="w-full" onClick={() => window.location.href = '/login'}>
                                        Iniciar sesión
                                    </Button>
                                </div>
                            )}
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
