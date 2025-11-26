import React from "react";
import Image from "next/image";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Producto } from "@/types";
import { ImageIcon, ShoppingCart } from "lucide-react";

interface ProductoCardProps {
    producto: Producto;
    onViewDetails: (producto: Producto) => void;
    onAddToCart: (producto: Producto) => void;
    isAuthenticated: boolean;
}

export const ProductoCard: React.FC<ProductoCardProps> = ({ producto, onViewDetails, onAddToCart, isAuthenticated }) => {
    return (
        <Card className="flex flex-col overflow-hidden">
            <CardHeader>
                <CardTitle className="text-xl font-bold leading-tight">{producto.nombre}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg p-2">
                    <div className="relative aspect-square">
                        {producto.foto_url ? (
                            <Image
                                src={producto.foto_url}
                                alt={producto.nombre}
                                fill
                                className="rounded-md object-cover border"
                            />
                        ) : (
                            <div className="w-full h-full rounded-md border bg-muted flex items-center justify-center">
                                <ImageIcon className="text-muted-foreground h-1/3 w-1/3" />
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col items-start mt-auto pt-4">
                <p className="text-2xl font-bold mb-4">Bs. {parseFloat(String(producto.precio)).toFixed(2)}</p>
                <div className="flex justify-between w-full">
                    <Button variant="outline" onClick={() => onViewDetails(producto)}>
                        Ver Detalles
                    </Button>
                    <Button
                        onClick={() => onAddToCart(producto)}
                        disabled={!isAuthenticated}
                        title={!isAuthenticated ? "Inicia sesión para comprar" : ""}
                    >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        {isAuthenticated ? "Añadir" : "Inicia sesión"}
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
};
