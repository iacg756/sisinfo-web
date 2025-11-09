"use client"

import {Table} from "@tanstack/react-table";
import {XIcon} from "lucide-react";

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
}

export function UsuariosTableToolbar<TData>({table, filterOptions}: UsuariosTableToolbarProps<TData>) {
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
            <DataTableViewOptions table={table}/>
        </div>
    );
}
