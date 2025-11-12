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
}

export const ProductoCard: React.FC<ProductoCardProps> = ({ producto, onViewDetails }) => {
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="truncate text-lg font-bold">{producto.nombre}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <div className="relative aspect-square mb-4">
                    <Image
                        src={producto.foto_url || "/placeholder.svg"}
                        alt={producto.nombre}
                        fill
                        className="rounded-md object-cover"
                    />
                </div>
                <p className="text-lg font-semibold">${parseFloat(String(producto.precio)).toFixed(2)}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => onViewDetails(producto)}>
                    Ver Detalles
                </Button>
                <Button>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Añadir
                </Button>
            </CardFooter>
        </Card>
    );
};
