"use client";

import React, { useState, useEffect } from 'react';
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem } from '@/components/ui/command';
import { Card, CardContent } from '@/components/ui/card';
import { useDebounce } from '@/hooks/use-debounce';
import { Producto, PaginatedResponse } from '@/types';
import Image from "next/image";

import { Button } from '@/components/ui/button';
import { ImageIcon } from 'lucide-react';

interface CarritoProductSearchProps {
    searchProducts: (query: string, page?: number, append?: boolean) => void;
    addProductToCart: (product: Producto) => void;
    productos: Producto[];
    loading: boolean;
    paginationMeta: PaginatedResponse<Producto>['meta'] | null;
}

export function CarritoProductSearch({
    searchProducts,
    addProductToCart,
    productos,
    loading,
    paginationMeta,
}: CarritoProductSearchProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebounce(searchQuery, 300);

    useEffect(() => {
        searchProducts(debouncedSearchQuery, 1, false);
    }, [debouncedSearchQuery, searchProducts]);

    const handleLoadMore = () => {
        if (paginationMeta && paginationMeta.currentPage < paginationMeta.totalPages) {
            searchProducts(debouncedSearchQuery, paginationMeta.currentPage + 1, true);
        }
    };

    return (
        <Card>
            <CardContent className="p-4">
                <Command shouldFilter={false}>
                    <CommandInput
                        value={searchQuery}
                        onValueChange={setSearchQuery}
                        placeholder="Buscar producto por nombre, código..."
                    />
                    <CommandList>
                        {loading && productos.length === 0 && <div className="p-4 text-center">Buscando...</div>}
                        {!loading && !productos.length && debouncedSearchQuery.length > 2 && (
                            <CommandEmpty>No se encontraron productos.</CommandEmpty>
                        )}
                        {productos.map((producto) => (
                            <CommandItem
                                key={producto.id}
                                onSelect={() => addProductToCart(producto)}
                                className="flex items-center justify-between cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    {producto.foto_url ? (
                                        <Image
                                            src={producto.foto_url}
                                            alt={producto.nombre}
                                            width={60}
                                            height={60}
                                            className="rounded-md object-cover border"
                                        />
                                    ) : (
                                        <div className="w-15 h-15 rounded-md border bg-muted flex items-center justify-center">
                                            <ImageIcon className="text-muted-foreground h-1/3 w-1/3" />
                                        </div>
                                    )}
                                    <div>
                                        <div className="font-medium">{producto.nombre}</div>
                                        <div className="text-sm text-muted-foreground">Stock: {producto.stock}</div>
                                    </div>
                                </div>
                                <div className="font-mono text-right">
                                    Bs. {Number(producto.precio).toFixed(2)}
                                </div>
                            </CommandItem>
                        ))}
                        {paginationMeta && paginationMeta.currentPage < paginationMeta.totalPages && (
                            <CommandItem onSelect={handleLoadMore} className="flex justify-center">
                                <Button variant="link">
                                    {loading ? "Cargando..." : "Cargar más productos"}
                                </Button>
                            </CommandItem>
                        )}
                    </CommandList>
                </Command>
            </CardContent>
        </Card>
    );
}
