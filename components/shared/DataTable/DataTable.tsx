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
    Table,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table"
import {DataTablePagination} from "@/components/shared/DataTable/DataTablePagination";
import {PaginationMeta} from "@/types";
import {DataTableContent} from "@/components/shared/DataTable/DataTableContent";


interface TableToolbarProps<TData> {
    table: Table<TData>;
    handleCreate: () => void;
}


interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    handleCreate: () => void;
    paginationMeta?: PaginationMeta;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    Toolbar: <TData>({table, handleCreate}: TableToolbarProps<TData>) => React.ReactNode,
}

export function DataTable<TData, TValue>({
                                             columns,
                                             data,
                                             handleCreate,
                                             paginationMeta,
                                             onPageChange,
                                             onPageSizeChange,
                                             Toolbar,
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
            <Toolbar table={table} handleCreate={handleCreate}/>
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
