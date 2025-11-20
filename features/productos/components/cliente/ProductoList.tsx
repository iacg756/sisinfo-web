import React from "react";
import { Producto } from "@/types";
import { ProductoCard } from "./ProductoCard";

interface ProductoListProps {
    productos: Producto[];
    onViewDetails: (producto: Producto) => void;
    onAddToCart: (producto: Producto) => void;
    isAuthenticated: boolean;
}

export const ProductoList: React.FC<ProductoListProps> = ({ productos, onViewDetails, onAddToCart, isAuthenticated }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productos.map((producto) => (
                <ProductoCard
                    key={producto.id}
                    producto={producto}
                    onViewDetails={onViewDetails}
                    onAddToCart={onAddToCart}
                    isAuthenticated={isAuthenticated}
                />
            ))}
        </div>
    );
};
