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
import { ShoppingCart } from "lucide-react";

interface ProductoCardProps {
    producto: Producto;
    onViewDetails: (producto: Producto) => void;
    onAddToCart: (producto: Producto) => void;
}

export const ProductoCard: React.FC<ProductoCardProps> = ({ producto, onViewDetails, onAddToCart }) => {
    return (
        <Card className="flex flex-col overflow-hidden">
            <CardHeader>
                <CardTitle className="text-xl font-bold leading-tight">{producto.nombre}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg p-2">
                    <div className="relative aspect-square">
                        <Image
                            src={producto.foto_url || "/placeholder.png"}
                            alt={producto.nombre}
                            fill
                            className="rounded-md object-cover"
                        />
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col items-start mt-auto pt-4">
                <p className="text-2xl font-bold mb-4">Bs. {parseFloat(String(producto.precio)).toFixed(2)}</p>
                <div className="flex justify-between w-full">
                    <Button variant="outline" onClick={() => onViewDetails(producto)}>
                        Ver Detalles
                    </Button>
                    <Button onClick={() => onAddToCart(producto)}>
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Añadir
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
};
