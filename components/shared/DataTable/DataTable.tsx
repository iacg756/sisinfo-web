"use client"

import * as React from "react"
import {
    ColumnDef,
    ColumnFiltersState,
    getCoreRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table"
import {DataTablePagination} from "@/components/shared/DataTable/DataTablePagination";
import {PaginationMeta} from "@/types";
import {DataTableContent} from "@/components/shared/DataTable/DataTableContent";
import {DataTableToolbar} from "@/components/shared/DataTable/DataTableToolbar";


interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    handleCreate?: () => void;
    paginationMeta?: PaginationMeta;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    onSearchChange?: (value: string) => void;
    searchTerm?: string;
    createText?: string;
    searchPlaceholder?: string;
    toolbarContent?: React.ReactNode;
    isFiltered?: boolean;
    onClearFilters?: () => void;
    hasCreateButton?: boolean;
}

export function DataTable<TData, TValue>({
                                             columns,
                                             data,
                                             handleCreate,
                                             paginationMeta,
                                             onPageChange,
                                             onPageSizeChange,
                                             onSearchChange,
                                             searchTerm,
                                             createText,
                                             searchPlaceholder,
                                             toolbarContent,
                                             isFiltered,
                                             onClearFilters,
                                             hasCreateButton = true,
                                         }: DataTableProps<TData, TValue>) {

    const [rowSelection, setRowSelection] = React.useState({})
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({})
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
        []
    )

    const table = useReactTable({
        data,
        columns,
        state: {
            columnVisibility,
            rowSelection,
            columnFilters,
        },
        enableRowSelection: true,
        onRowSelectionChange: setRowSelection,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        manualPagination: !!paginationMeta,
        pageCount: paginationMeta?.totalPages ?? -1,
    })

    return (
        <div className="space-y-4">
            <DataTableToolbar
                table={table}
                handleCreate={handleCreate}
                onSearchChange={onSearchChange}
                searchTerm={searchTerm}
                createText={createText}
                searchPlaceholder={searchPlaceholder}
                isFiltered={isFiltered}
                onClearFilters={onClearFilters}
                hasCreateButton={hasCreateButton}
            >
                {toolbarContent}
            </DataTableToolbar>
            <DataTableContent table={table} columns={columns}/>
            <DataTablePagination
                table={table}
                paginationMeta={paginationMeta}
                onPageChange={onPageChange}
                onPageSizeChange={onPageSizeChange}
            />
        </div>
    )
}
