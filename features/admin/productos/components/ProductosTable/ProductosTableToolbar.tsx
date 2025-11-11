"use client"

import {Table} from "@tanstack/react-table";
import {PlusIcon, XIcon} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";
import {DataTableFacetedFilter} from "@/components/shared/DataTable/DataTableFacetedFilter";

interface ProductosTableToolbarProps<TData> {
    table: Table<TData>;
    categoriaFilterOptions: {
        label: string
        value: string
        icon?: React.ComponentType<{ className?: string }>
    }[];
    disponibilidadFilterOptions: {
        label: string
        value: string
        icon?: React.ComponentType<{ className?: string }>
    }[];
    handleCreate: () => void;
}

export function ProductosTableToolbar<TData>({
                                                 table,
                                                 categoriaFilterOptions,
                                                 disponibilidadFilterOptions,
                                                 handleCreate
                                             }: ProductosTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0;

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Filtrar por nombre..."
                    value={(table.getColumn("nombre")?.getFilterValue() as string) ?? ""}
                    onChange={(event) =>
                        table.getColumn("nombre")?.setFilterValue(event.target.value)
                    }
                    className="h-8 w-[150px] lg:w-[250px]"
                />
                {table.getColumn("categoria") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("categoria")}
                        title="Categoría"
                        options={categoriaFilterOptions}
                    />
                )}
                {table.getColumn("estado_disponibilidad") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("estado_disponibilidad")}
                        title="Disponibilidad"
                        options={disponibilidadFilterOptions}
                    />
                )}
                {isFiltered && (
                    <Button
                        variant="ghost"
                        onClick={() => table.resetColumnFilters()}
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
                    className="ml-auto hidden h-8 lg:flex"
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
