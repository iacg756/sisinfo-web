"use client"

import {Table} from "@tanstack/react-table";
import {PlusIcon, XIcon} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";
import {DataTableFacetedFilter} from "@/components/shared/DataTable/DataTableFacetedFilter";

interface UsuariosTableToolbarProps<TData> {
    table: Table<TData>;
    filterOptions: {
        label: string
        value: string
        icon?: React.ComponentType<{ className?: string }>
    }[];
    handleCreate: () => void;
}

export function UsuariosTableToolbar<TData>({table, filterOptions, handleCreate}: UsuariosTableToolbarProps<TData>) {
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
                {table.getColumn("rol") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("rol")}
                        title="Rol"
                        options={filterOptions}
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
                    variant="outline"
                    size="sm"
                    className="ml-auto hidden h-8 lg:flex"
                    onClick={handleCreate}
                >
                    <PlusIcon className="mr-2 h-4 w-4"/>
                    Crear Usuario
                </Button>
                <DataTableViewOptions table={table}/>
            </div>
        </div>
    );
}
