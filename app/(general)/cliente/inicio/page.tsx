"use client";

import React, { useEffect, useState } from "react";
import { useProductos } from "@/features/cliente/productos/hooks/useProductos";
import { ProductoList } from "@/features/cliente/productos/components/ProductoList";
import { ProductoDetailDialog } from "@/features/cliente/productos/components/ProductoDetailDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Producto } from "@/types";

export default function InicioPage() {
    const { productos, loading, error, fetchProductos } = useProductos();
    const [selectedProducto, setSelectedProducto] = useState<Producto | null>(null);
    const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

    useEffect(() => {
        fetchProductos();
    }, [fetchProductos]);

    const handleViewDetails = (producto: Producto) => {
        setSelectedProducto(producto);
        setIsDetailDialogOpen(true);
    };

    const renderSkeletons = () => (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="flex flex-col space-y-3">
                    <Skeleton className="h-[200px] w-full rounded-xl" />
                    <div className="space-y-2 mt-2">
                        <Skeleton className="h-4 w-[200px]" />
                        <Skeleton className="h-4 w-[150px]" />
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="container mx-auto p-4 sm:p-6 md:p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Productos</h1>
                <p className="text-muted-foreground">
                    Explora nuestro catálogo de productos frescos y de alta calidad.
                </p>
            </div>

            {error && (
                <Alert variant="destructive" className="mb-8">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {loading ? (
                renderSkeletons()
            ) : (
                <ProductoList productos={productos} onViewDetails={handleViewDetails} />
            )}

            <ProductoDetailDialog
                producto={selectedProducto}
                open={isDetailDialogOpen}
                onOpenChange={setIsDetailDialogOpen}
            />
        </div>
    );
}
