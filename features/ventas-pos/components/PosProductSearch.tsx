"use client";

import React, {useMemo, useState, useCallback} from 'react';
import {Producto, PaginationMeta} from '@/types';
import {ServerPaginatedCombobox, ComboboxOption} from '@/components/shared/Form/ServerPaginatedCombobox';

interface PosProductSearchProps {
    searchProducts: (search: string, page?: number, append?: boolean) => void;
    addProductToCart: (product: Producto) => void;
    productos: Producto[];
    loading: boolean;
    paginationMeta: PaginationMeta | null;
}

export function PosProductSearch({
                                     searchProducts,
                                     addProductToCart,
                                     productos,
                                     loading,
                                     paginationMeta,
                                 }: PosProductSearchProps) {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");

    const handleSearchChange = (newSearch: string) => {
        setSearch(newSearch);
        setPage(1); // Reset page when search term changes
        searchProducts(newSearch, 1, false);
    };

    const fetchNextPage = useCallback(() => {
        if (!paginationMeta || productos.length >= paginationMeta.totalItems) return;
        const nextPage = page + 1;
        setPage(nextPage);
        searchProducts(search, nextPage, true);
    }, [page, paginationMeta, productos.length, search, searchProducts]);

    const productOptions = useMemo((): ComboboxOption[] =>
            productos.map(p => ({
                value: p.id.toString(),
                label: `${p.nombre} - $${parseFloat(String(p.precio)).toFixed(2)} (Stock: ${p.stock})`,
            })),
        [productos]);

    const handleSelect = (value: string) => {
        const selectedProduct = productos.find(p => p.id.toString() === value);
        if (selectedProduct) {
            addProductToCart(selectedProduct);
        }
    };

    return (
        <ServerPaginatedCombobox
            id="product-search"
            value={undefined} // This combobox is for selection only, not for displaying a selected value
            onSelect={handleSelect}
            options={productOptions}
            totalCount={paginationMeta?.totalItems || 0}
            isLoading={loading}
            fetchNextPage={fetchNextPage}
            onSearchChange={handleSearchChange}
            placeholder="Buscar producto por nombre o código..."
            searchPlaceholder="Escribe para buscar..."
            emptyText="No se encontraron productos disponibles."
        />
    );
}
