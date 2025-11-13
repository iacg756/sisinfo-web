"use client"

import {Table} from "@tanstack/react-table";
import {PlusIcon, XIcon, PackageIcon, PackageCheckIcon} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";
import {DataTableServerFacetedFilter} from "@/components/shared/DataTable/DataTableServerFacetedFilter";

interface ProductosTableToolbarProps<TData> {
    table: Table<TData>;
    handleCreate: () => void;
    onSearchChange?: (value: string) => void;
    searchTerm?: string;
    estadoFilter?: string[];
    onEstadoFilterChange?: (values: string[]) => void;
}

export function ProductosTableToolbar<TData>({
                                                 table,
                                                 handleCreate,
                                                 onSearchChange,
                                                 searchTerm,
                                                 estadoFilter = [],
                                                 onEstadoFilterChange,
                                             }: ProductosTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0 || estadoFilter.length > 0;

    const estadoOptions = [
        {
            label: "Disponible",
            value: "disponible",
            icon: PackageCheckIcon,
        },
        {
            label: "Agotado",
            value: "agotado",
            icon: PackageIcon,
        },
    ];

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Buscar por nombre, código o descripción..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="h-8 w-[150px] lg:w-[300px]"
                />
                <DataTableServerFacetedFilter
                    title="Estado"
                    options={estadoOptions}
                    selectedValues={estadoFilter}
                    onValueChange={onEstadoFilterChange}
                />
                {isFiltered && (
                    <Button
                        variant="ghost"
                        onClick={() => {
                            table.resetColumnFilters();
                            onEstadoFilterChange?.([]);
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
                    Crear Producto
                </Button>
                <DataTableViewOptions table={table}/>
            </div>
        </div>
    );
}
