"use client"

import { useCarrito } from "@/features/carrito/hooks/useCarrito";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import { Producto, SortOrder } from "@/types";
import { useProductos } from "@/features/productos/hooks/useProductos";
import { useCategorias } from "@/features/categorias/hooks/useCategorias";
import { AlertCircle, Search, ShoppingBag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductoList } from "@/features/productos/components/cliente/ProductoList";
import { ProductoDetailDialog } from "@/features/productos/components/cliente/ProductoDetailDialog";
import { useAuth } from "@/features/auth/context/AuthContext";

export default function InicioPage() {
    // State for filters and pagination
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
    const [page, setPage] = useState(1);

    // State for accumulating products for "load more" functionality
    const [displayedProductos, setDisplayedProductos] = useState<Producto[]>([]);

    // Dialog state
    const [selectedProducto, setSelectedProducto] = useState<Producto | null>(null);
    const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

    // Data fetching hooks
    const {
        productos: fetchedProductos,
        paginationMeta,
        loading,
        error,
        fetchProductos,
    } = useProductos();
    const { categorias, fetchCategorias } = useCategorias();
    const { addProductToCart } = useCarrito();
    const { toast } = useToast();
    const { isAuthenticated } = useAuth();

    // Initial data fetch for categories
    useEffect(() => {
        fetchCategorias({ page: 1, limit: 50 });
    }, []);

    // Main data fetching effect for products
    useEffect(() => {
        fetchProductos({
            page,
            limit: 12,
            search: debouncedSearchTerm,
            searchFields: ["nombre", "descripcion"],
            sortField: "nombre",
            sortOrder: SortOrder.ASC,
            filter: selectedCategoryId ? { "categoria.id": selectedCategoryId } : undefined,
        });
    }, [debouncedSearchTerm, selectedCategoryId, page]);

    // Effect to accumulate products for infinite scroll illusion
    useEffect(() => {
        if (fetchedProductos) {
            if (page === 1) {
                setDisplayedProductos(fetchedProductos);
            } else {
                // Prevent adding duplicate items on re-renders
                setDisplayedProductos((prev) => {
                    const existingIds = new Set(prev.map(p => p.id));
                    const newProducts = fetchedProductos.filter(p => !existingIds.has(p.id));
                    return [...prev, ...newProducts];
                });
            }
        }
    }, [fetchedProductos, page]);

    // Effect to reset page and products when filters change
    useEffect(() => {
        setPage(1);
    }, [debouncedSearchTerm, selectedCategoryId]);

    // Handlers
    const handleViewDetails = (producto: Producto) => {
        setSelectedProducto(producto);
        setIsDetailDialogOpen(true);
    };

    const handleAddToCart = (producto: Producto) => {
        addProductToCart(producto);
        toast({
            title: "Producto añadido",
            description: `${producto.nombre} ha sido añadido a tu carrito.`,
        });
    };

    const handleAddToCartFromDialog = (producto: Producto, quantity: number) => {
        addProductToCart(producto, quantity);
        toast({
            title: "Producto añadido",
            description: `${quantity} x ${producto.nombre} ha sido añadido a tu carrito.`,
        });
    };

    const handleSelectCategory = (id: number | null) => {
        setSelectedCategoryId(id);
    };

    const handleLoadMore = () => {
        if (paginationMeta && paginationMeta.currentPage < paginationMeta.totalPages) {
            setPage((prev) => prev + 1);
        }
    };

    const hasMorePages = paginationMeta ? paginationMeta.currentPage < paginationMeta.totalPages : false;

    return (
        <div className="flex flex-col min-h-screen bg-background w-full">
            <main className="flex-1 w-full">
                {/* Hero Section */}
                <section
                    className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-t from-transparent to-gray-200 dark:from-transparent dark:to-primary">
                    <div className="w-full px-4 md:px-6 text-center">
                        <div className="w-full max-w-3xl mx-auto space-y-4">
                            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                                Descubre lo Mejor en Mercado Lite
                            </h1>
                            <p className="text-muted-foreground md:text-xl">
                                Tu tienda de confianza para encontrar todo lo que necesitas, desde electrónica hasta
                                moda.
                            </p>
                            <div className="relative max-w-xl mx-auto">
                                <Search
                                    className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    type="text"
                                    placeholder="Buscar productos..."
                                    className="w-full rounded-full bg-white dark:bg-gray-950 pl-12 pr-4 h-12 text-lg shadow-sm"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Category and Product Section */}
                <section className="w-full py-12 md:py-16">
                    <div className=" px-4 md:px-6">
                        {/* Category Filters */}
                        <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap mb-10">
                            <Button
                                variant={selectedCategoryId === null ? "default" : "outline"}
                                className="rounded-full transition-all"
                                onClick={() => handleSelectCategory(null)}
                            >
                                Todos
                            </Button>
                            {categorias.map((cat) => (
                                <Button
                                    key={cat.id}
                                    variant={selectedCategoryId === cat.id ? "default" : "outline"}
                                    className="rounded-full transition-all"
                                    onClick={() => handleSelectCategory(cat.id)}
                                >
                                    {cat.nombre}
                                </Button>
                            ))}
                        </div>

                        {/* Product Grid */}
                        <div className="space-y-8">
                            {error && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertTitle>Error</AlertTitle>
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            {loading && page === 1 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                    {Array.from({ length: 8 }).map((_, index) => (
                                        <div key={index} className="flex flex-col space-y-3">
                                            <Skeleton className="h-64 w-full rounded-lg" />
                                            <Skeleton className="h-6 w-3/4" />
                                            <Skeleton className="h-8 w-1/2" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {!loading && displayedProductos.length === 0 && (
                                <div className="text-center py-16">
                                    <ShoppingBag className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-4 text-lg font-semibold">No se encontraron productos</h3>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Intenta ajustar tu búsqueda o filtros de categoría.
                                    </p>
                                </div>
                            )}

                            {displayedProductos.length > 0 &&
                                <ProductoList
                                    productos={displayedProductos}
                                    onViewDetails={handleViewDetails}
                                    onAddToCart={handleAddToCart}
                                    isAuthenticated={isAuthenticated}
                                />}

                            <div className="flex justify-center mt-8">
                                {hasMorePages && (
                                    <Button onClick={handleLoadMore} disabled={loading} variant="secondary">
                                        {loading ? "Cargando..." : "Cargar más productos"}
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <ProductoDetailDialog
                producto={selectedProducto}
                open={isDetailDialogOpen}
                onOpenChange={setIsDetailDialogOpen}
                onAddToCart={handleAddToCartFromDialog}
                isAuthenticated={isAuthenticated}
            />
        </div>
    );
}
