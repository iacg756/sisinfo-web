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
    SortingState,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table"
import {DataTablePagination} from "@/components/shared/DataTable/DataTablePagination";
import {LotesTableToolbar} from "./LotesTableToolbar";
import {DataTableContent} from "@/components/shared/DataTable/DataTableContent";
import {PaginationMeta} from "@/types";

interface LoteTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    handleCreate: () => void;
    paginationMeta?: PaginationMeta;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
}

export function LotesTable<TData, TValue>({
                                              columns,
                                              data,
                                              handleCreate,
                                              paginationMeta,
                                              onPageChange,
                                              onPageSizeChange,
                                          }: LoteTableProps<TData, TValue>) {
    const [rowSelection, setRowSelection] = React.useState({})
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({})
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
        []
    )
    const [sorting, setSorting] = React.useState<SortingState>([])

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            columnVisibility,
            rowSelection,
            columnFilters,
        },
        enableRowSelection: true,
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
    })

    return (
        <div className="space-y-4">
            <LotesTableToolbar table={table} handleCreate={handleCreate}/>
            <DataTableContent table={table} columns={columns}/>
            <DataTablePagination table={table} paginationMeta={paginationMeta} onPageChange={onPageChange}
                                 onPageSizeChange={onPageSizeChange}/>
        </div>
    )
}
