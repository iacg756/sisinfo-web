"use client";

import React, {useState, useEffect} from 'react';
import {Command, CommandInput, CommandList, CommandEmpty, CommandItem} from '@/components/ui/command';
import {Card, CardContent} from '@/components/ui/card';
import {useDebounce} from '@/hooks/use-debounce';
import {Producto, PaginatedResponse} from '@/types';
import Image from "next/image";

interface CarritoProductSearchProps {
    searchProducts: (query: string, page?: number) => void;
    addProductToCart: (product: Producto) => void;
    productos: Producto[];
    loading: boolean;
    paginationMeta: PaginatedResponse<any>['meta'] | null;
}

export function CarritoProductSearch({
                                         searchProducts,
                                         addProductToCart,
                                         productos,
                                         loading,
                                     }: CarritoProductSearchProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebounce(searchQuery, 300);

    useEffect(() => {
        searchProducts(debouncedSearchQuery);
    }, [debouncedSearchQuery, searchProducts]);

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
                        {loading && <div className="p-4 text-center">Buscando...</div>}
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
                                    <Image
                                        src={producto.imagen || '/placeholder.png'}
                                        alt={producto.nombre}
                                        width={40}
                                        height={40}
                                        className="rounded-md object-cover"
                                    />
                                    <div>
                                        <div className="font-medium">{producto.nombre}</div>
                                        <div className="text-sm text-muted-foreground">Stock: {producto.stock}</div>
                                    </div>
                                </div>
                                <div className="font-mono text-right">
                                    ${Number(producto.precio).toFixed(2)}
                                </div>
                            </CommandItem>
                        ))}
                    </CommandList>
                </Command>
            </CardContent>
        </Card>
    );
}
