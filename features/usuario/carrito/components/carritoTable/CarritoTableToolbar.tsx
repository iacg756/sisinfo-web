"use client"

import { Table } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, XIcon } from "lucide-react"
import { DataTableViewOptions } from "@/components/shared/DataTable/DataTableViewOptions"
import { Detalle_Carrito } from "@/types"

interface CarritoTableToolbarProps {
    table: Table<Detalle_Carrito>
    onDeleteSelected: () => void
}

export function CarritoTableToolbar({
    table,
    onDeleteSelected,
}: CarritoTableToolbarProps) {
    const selectedRowsCount = table.getFilteredSelectedRowModel().rows.length;
    const isFiltered = table.getState().columnFilters.length > 0;

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Buscar productos..."
                    value={(table.getColumn("producto_nombre")?.getFilterValue() as string) ?? ""}
                    onChange={(event) =>
                        table.getColumn("producto_nombre")?.setFilterValue(event.target.value)
                    }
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
                    variant="destructive"
                    className="ml-auto h-8 flex"
                    onClick={onDeleteSelected}
                    disabled={selectedRowsCount === 0}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Eliminar Seleccionados
                </Button>
            </div>
        </div>
    )
}