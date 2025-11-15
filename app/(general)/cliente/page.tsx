"use client";

import React, {useEffect, useState, useRef} from "react";
import {useProductos} from "@/features/productos/hooks/useProductos";
import {useCategorias} from "@/features/categorias/hooks/useCategorias";
import {ProductoList} from "@/features/productos/components/cliente/ProductoList";
import {CategoriaList} from "@/features/categorias/components/cliente/CategoriaList";
import {ProductoDetailDialog} from "@/features/productos/components/cliente/ProductoDetailDialog";
import {CategoriaDetailDialog} from "@/features/categorias/components/cliente/CategoriaDetailDialog";
import {Skeleton} from "@/components/ui/skeleton";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle, ChevronLeft, ChevronRight, Search} from "lucide-react";
import {Input} from "@/components/ui/input";
import {Producto, Categoria} from "@/types";
import {Button} from "@/components/ui/button";

export default function InicioPage() {
    const {productos, loading, error, fetchProductos} = useProductos();
    const {categorias, fetchCategorias} = useCategorias();

    const [selectedProducto, setSelectedProducto] = useState<Producto | null>(null);
    const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
    const [selectedCategoria, setSelectedCategoria] = useState<Categoria | null>(null);
    const [isCategoriaDialogOpen, setIsCategoriaDialogOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetchProductos();
        fetchCategorias();
    }, [fetchProductos, fetchCategorias]);

    const handleViewDetails = (producto: Producto) => {
        setSelectedProducto(producto);
        setIsDetailDialogOpen(true);
    };

    const handleCategoriaClick = (categoria: Categoria) => {
        setSelectedCategoria(categoria);
        setIsCategoriaDialogOpen(true);
    };

    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return;
        const scrollAmount = 200;
        scrollRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    const filteredProductos = productos.filter((p) =>
        p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const renderSkeletons = () => (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({length: 8}).map((_, index) => (
                <div key={index} className="flex flex-col space-y-3">
                    <Skeleton className="h-[200px] w-full rounded-xl"/>
                    <div className="space-y-2 mt-2">
                        <Skeleton className="h-4 w-[200px]"/>
                        <Skeleton className="h-4 w-[150px]"/>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="container mx-auto p-4 sm:p-6 md:p-8">
            {/* Barra superior con buscador */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
                <h1 className="text-3xl font-bold tracking-tight">Productos</h1>
                <div className="relative w-full sm:w-1/2">
                    <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground"/>
                    <Input
                        type="text"
                        placeholder="Buscar productos..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Barra de categorías */}
            <div className="relative mb-10">
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10"
                    onClick={() => scroll("left")}
                >
                    <ChevronLeft className="h-5 w-5"/>
                </Button>

                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto space-x-4 px-10 scrollbar-hide scroll-smooth"
                >
                    <CategoriaList categorias={categorias} onSelect={handleCategoriaClick}/>
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10"
                    onClick={() => scroll("right")}
                >
                    <ChevronRight className="h-5 w-5"/>
                </Button>
            </div>

            {/* Alertas de error */}
            {error && (
                <Alert variant="destructive" className="mb-8">
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {/* Lista de productos */}
            {loading ? (
                renderSkeletons()
            ) : (
                <ProductoList productos={filteredProductos} onViewDetails={handleViewDetails}/>
            )}

            {/* Modales de detalle */}
            <ProductoDetailDialog
                producto={selectedProducto}
                open={isDetailDialogOpen}
                onOpenChange={setIsDetailDialogOpen}
            />

            <CategoriaDetailDialog
                categoria={selectedCategoria}
                open={isCategoriaDialogOpen}
                onOpenChange={setIsCategoriaDialogOpen}
            />
        </div>
    );
}
