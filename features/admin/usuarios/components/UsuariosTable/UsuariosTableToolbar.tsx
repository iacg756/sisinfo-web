"use client"

import {Table} from "@tanstack/react-table";
import {PlusIcon} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";

interface UsuariosTableToolbarProps<TData> {
    table: Table<TData>;
    handleCreate: () => void;
    onSearchChange?: (value: string) => void;
    searchTerm?: string;
}

export function UsuariosTableToolbar<TData>({
                                                table,
                                                handleCreate,
                                                onSearchChange,
                                                searchTerm
                                            }: UsuariosTableToolbarProps<TData>) {

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Filtrar por nombre..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="h-8 w-[150px] lg:w-[250px]"
                />
            </div>
            <div className="flex items-center space-x-2">
                <Button
                    size="sm"
                    className="ml-auto h-8 flex"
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
