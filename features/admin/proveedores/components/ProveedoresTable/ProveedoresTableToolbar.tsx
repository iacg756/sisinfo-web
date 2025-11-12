"use client"

import {Table} from "@tanstack/react-table";
import {PlusIcon, XIcon} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";

interface ProveedoresTableToolbarProps<TData> {
    table: Table<TData>;
    handleCreate: () => void;
    onSearchChange?: (value: string) => void;
    searchTerm?: string;
}

export function ProveedoresTableToolbar<TData>({
                                                 table,
                                                 handleCreate,
                                                 onSearchChange,
                                                 searchTerm
                                             }: ProveedoresTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0;

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Filtrar por nombre..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="h-8 w-[150px] lg:w-[250px]"
                />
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
                    className="ml-auto h-8 flex"
                    onClick={handleCreate}
                >
                    <PlusIcon className="mr-2 h-4 w-4"/>
                    Crear Proveedor
                </Button>
                <DataTableViewOptions table={table}/>
            </div>
        </div>
    );
}
