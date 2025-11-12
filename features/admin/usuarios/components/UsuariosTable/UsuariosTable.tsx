"use client"

import * as React from "react"
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    useReactTable,
    PaginationState,
    SortingState,
} from "@tanstack/react-table"

import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow,} from "@/components/ui/table"
import {DataTablePagination} from "@/components/shared/DataTable/DataTablePagination";
import {UsuariosTableToolbar} from "./UsuariosTableToolbar";
import {PaginationMeta} from "@/types";
import {DataTableContent} from "@/components/shared/DataTable/DataTableContent";

interface UserTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    filterOptions: {
        label: string
        value: string
        icon?: React.ComponentType<{ className?: string }>
    }[],
    handleCreate: () => void;
    paginationMeta: PaginationMeta;
    onPaginationChange: (pagination: PaginationState) => void;
    onSearchChange: (search: string) => void;
    onSortingChange?: (sorting: SortingState) => void;
}

export function UsuariosTable<TData, TValue>({
                                                 columns,
                                                 data,
                                                 filterOptions,
                                                 handleCreate,
                                                 paginationMeta,
                                                 onPaginationChange,
                                                 onSearchChange,
                                                 onSortingChange,
                                             }: UserTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [pagination, setPagination] = React.useState<PaginationState>({
        pageIndex: paginationMeta.currentPage - 1,
        pageSize: paginationMeta.itemsPerPage,
    })

    React.useEffect(() => {
        setPagination({
            pageIndex: paginationMeta.currentPage - 1,
            pageSize: paginationMeta.itemsPerPage,
        })
    }, [paginationMeta.currentPage, paginationMeta.itemsPerPage])

    const handlePaginationChange = (updaterOrValue: PaginationState | ((old: PaginationState) => PaginationState)) => {
        const newPagination = typeof updaterOrValue === 'function'
            ? updaterOrValue(pagination)
            : updaterOrValue;
        setPagination(newPagination);
        onPaginationChange(newPagination);
    }

    const handleSortingChange = (updaterOrValue: SortingState | ((old: SortingState) => SortingState)) => {
        const newSorting = typeof updaterOrValue === 'function'
            ? updaterOrValue(sorting)
            : updaterOrValue;
        setSorting(newSorting);
        if (onSortingChange) {
            onSortingChange(newSorting);
        }
    }

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            pagination,
        },
        pageCount: paginationMeta.totalPages,
        onPaginationChange: handlePaginationChange,
        onSortingChange: handleSortingChange,
        getCoreRowModel: getCoreRowModel(),
        manualPagination: true,
        manualSorting: true,
    })

    return (
        <div className="space-y-4">
            <UsuariosTableToolbar
                table={table}
                filterOptions={filterOptions}
                handleCreate={handleCreate}
                onSearchChange={onSearchChange}
            />
            <DataTableContent table={table} columns={columns}/>
            <DataTablePagination table={table}/>
        </div>
    )
}
