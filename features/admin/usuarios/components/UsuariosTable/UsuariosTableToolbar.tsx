"use client"

import {Table} from "@tanstack/react-table";
import {PlusIcon, XIcon} from "lucide-react";
import {useState} from "react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";

interface UsuariosTableToolbarProps<TData> {
    table: Table<TData>;
    filterOptions: {
        label: string
        value: string
        icon?: React.ComponentType<{ className?: string }>
    }[];
    handleCreate: () => void;
    onSearchChange: (search: string) => void;
}

export function UsuariosTableToolbar<TData>({table, filterOptions, handleCreate, onSearchChange}: UsuariosTableToolbarProps<TData>) {
    const [searchValue, setSearchValue] = useState("");

    const handleSearchChange = (value: string) => {
        setSearchValue(value);
        onSearchChange(value);
    };

    const handleClear = () => {
        setSearchValue("");
        onSearchChange("");
    };

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Buscar usuarios..."
                    value={searchValue}
                    onChange={(event) => handleSearchChange(event.target.value)}
                    className="h-8 w-[150px] lg:w-[250px]"
                />
                {searchValue && (
                    <Button
                        variant="ghost"
                        onClick={handleClear}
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
