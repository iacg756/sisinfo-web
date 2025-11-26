"use client"

import {Table} from "@tanstack/react-table";
import {PlusIcon, XIcon} from "lucide-react";
import * as React from "react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {DataTableViewOptions} from "@/components/shared/DataTable/DataTableViewOptions";

export interface DataTableToolbarProps<TData> {
    table: Table<TData>;
    handleCreate?: () => void;
    onSearchChange?: (value: string) => void;
    searchTerm?: string;
    searchPlaceholder?: string;
    createText?: string;
    children?: React.ReactNode;
    isFiltered?: boolean;
    onClearFilters?: () => void;
    hasCreateButton?: boolean;
}

export function DataTableToolbar<TData>({
                                            table,
                                            handleCreate,
                                            onSearchChange,
                                            searchTerm,
                                            searchPlaceholder,
                                            createText,
                                            children,
                                            isFiltered,
                                            onClearFilters,
                                            hasCreateButton,
                                        }: DataTableToolbarProps<TData>) {
    const internalIsFiltered = table.getState().columnFilters.length > 0;
    const showClearButton = isFiltered ?? internalIsFiltered;

    const handleClear = () => {
        if (onClearFilters) {
            onClearFilters();
        }
        table.resetColumnFilters();
    };

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder={searchPlaceholder}
                    value={searchTerm}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="h-8 w-[200px] lg:w-[350px]"
                />
                {children}
                {showClearButton && (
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
                {hasCreateButton && handleCreate && createText && (
                    <Button
                        size="sm"
                        className="ml-auto h-8 flex"
                        onClick={handleCreate}
                    >
                        <PlusIcon className="mr-2 h-4 w-4"/>
                        {createText}
                    </Button>
                )}
                <DataTableViewOptions table={table}/>
            </div>
        </div>
    );
}
