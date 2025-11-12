"use client"

import * as React from "react"
import {
    ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { DataTablePagination } from "@/components/shared/DataTable/DataTablePagination"; // Asumiendo que esta ruta existe
import { CarritoTableToolbar } from "./CarritoTableToolbar";
import { Detalle_Carrito } from "@/types";
import { getCarritoColumns } from "./CarritoTableColumns";



interface CarritoTableProps {
    data: Detalle_Carrito[]
    // Acciones para las columnas
    onUpdateQuantity: (detalleId: number, newQuantity: number) => void;
    onDelete: (detalle: Detalle_Carrito) => void;
    loadingDetailId: number | null; // ID del detalle que está en proceso de actualización
    // Acciones para la barra de herramientas
    onClearCart: () => void;
    estaVacio: boolean;
}

export function CarritoTable({
    data,
    onUpdateQuantity,
    onDelete,
    onClearCart,
    estaVacio,
    loadingDetailId,
}: CarritoTableProps) {
    const [rowSelection, setRowSelection] = React.useState({})
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({})
    // El filtro ahora apunta a 'producto_nombre' según la columna definida
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [sorting, setSorting] = React.useState<SortingState>([])

    // Las columnas se obtienen con los nuevos handlers y el estado de carga
    const columns = getCarritoColumns({ onDelete, onUpdateQuantity, loadingDetailId })

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            columnVisibility,
            rowSelection,
            columnFilters,
        },
        enableRowSelection: false, // Desactivar selección de fila si no se usa
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        // Se pueden omitir getFacetedRowModel y getFacetedUniqueValues si no se usan
    })

    return (
        <div className="space-y-4">
            {/* Toolbar con búsqueda y botón "Vaciar Carrito" */}
            <CarritoTableToolbar
                table={table}
                onClearCart={onClearCart}
                estaVacio={estaVacio}
            />
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id} colSpan={header.colSpan}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.original.id === loadingDetailId ? "loading" : ""}
                                    className={row.original.id === loadingDetailId ? "opacity-60 transition-opacity" : ""}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    El carrito está vacío.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <DataTablePagination table={table} />
        </div>
    )
}