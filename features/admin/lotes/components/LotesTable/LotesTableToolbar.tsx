"use client"

import {Table} from "@tanstack/react-table";
import {PackageIcon, PlusIcon, XIcon} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";
import {DataTableServerFacetedFilter} from "@/components/shared/DataTable/DataTableServerFacetedFilter";
import {Producto} from "@/types";

interface LotesTableToolbarProps<TData> {
    table: Table<TData>;
    handleCreate: () => void;
    onSearchChange?: (value: string) => void;
    searchTerm?: string;
    productos?: Producto[];
    productoFilter?: string[];
    onProductoFilterChange?: (values: string[]) => void;
}

export function LotesTableToolbar<TData>({
                                             table,
                                             handleCreate,
                                             onSearchChange,
                                             searchTerm,
                                             productos = [],
                                             productoFilter = [],
                                             onProductoFilterChange,
                                         }: LotesTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0 || productoFilter.length > 0;

    const productoOptions = productos.map(producto => ({
        label: producto.nombre,
        value: producto.nombre,
        icon: PackageIcon,
    }));

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Buscar por código de lote o producto..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="h-8 w-[150px] lg:w-[300px]"
                />
                {productoOptions.length > 0 && (
                    <DataTableServerFacetedFilter
                        title="Producto"
                        options={productoOptions}
                        selectedValues={productoFilter}
                        onValueChange={onProductoFilterChange}
                    />
                )}
                {isFiltered && (
                    <Button
                        variant="ghost"
                        onClick={() => {
                            table.resetColumnFilters();
                            onProductoFilterChange?.([]);
                        }}
                        className="h-8 px-2 lg:px-3"
                    >
                        Limpiar
                        <XIcon className="ml-2 h-4 w-4"/>
                    </Button>
                )}
            </div>
            <div className="flex items-center space-x-2">
                <Button
                    size="sm"
                    className="ml-auto h-8 flex"
                    onClick={handleCreate}
                >
                    <PlusIcon className="mr-2 h-4 w-4"/>
                    Crear Lote
                </Button>
                <DataTableViewOptions table={table}/>
            </div>
        </div>
    );
}
