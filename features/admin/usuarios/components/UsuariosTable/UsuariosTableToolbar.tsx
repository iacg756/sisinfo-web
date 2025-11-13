"use client"

import {Table} from "@tanstack/react-table";
import {PlusIcon, ShieldIcon, XIcon} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";
import {DataTableServerFacetedFilter} from "@/components/shared/DataTable/DataTableServerFacetedFilter";
import {Rol} from "@/types";

interface UsuariosTableToolbarProps<TData> {
    table: Table<TData>;
    handleCreate: () => void;
    onSearchChange?: (value: string) => void;
    searchTerm?: string;
    roles?: Rol[];
    rolFilter?: string[];
    onRolFilterChange?: (values: string[]) => void;
}

export function UsuariosTableToolbar<TData>({
                                                table,
                                                handleCreate,
                                                onSearchChange,
                                                searchTerm,
                                                roles = [],
                                                rolFilter = [],
                                                onRolFilterChange,
                                            }: UsuariosTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0 || rolFilter.length > 0;

    const rolOptions = roles.map(rol => ({
        label: rol.nombre,
        value: rol.nombre,
        icon: ShieldIcon,
    }));

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Buscar por nombre, email o CI..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="h-8 w-[150px] lg:w-[300px]"
                />
                {rolOptions.length > 0 && (
                    <DataTableServerFacetedFilter
                        title="Rol"
                        options={rolOptions}
                        selectedValues={rolFilter}
                        onValueChange={onRolFilterChange}
                    />
                )}
                {isFiltered && (
                    <Button
                        variant="ghost"
                        onClick={() => {
                            table.resetColumnFilters();
                            onRolFilterChange?.([]);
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
                    Crear Usuario
                </Button>
                <DataTableViewOptions table={table}/>
            </div>
        </div>
    );
}
