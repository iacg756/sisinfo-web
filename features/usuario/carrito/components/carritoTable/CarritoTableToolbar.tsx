"use client"

import { Table } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Trash2 } from "lucide-react"
import { Detalle_Carrito } from "@/types"

interface CarritoTableToolbarProps {
    table: Table<Detalle_Carrito>
    onClearCart: () => void // Nuevo prop para vaciar el carrito
    estaVacio: boolean // Nuevo prop para habilitar/deshabilitar el botón
    onDeleteSelected: () => void
}

export function CarritoTableToolbar({
    table,
    onClearCart,
    estaVacio,
    onDeleteSelected,
}: CarritoTableToolbarProps) {
    const selectedRowsCount = table.getFilteredSelectedRowModel().rows.length;
    // La funcionalidad de handleCreate (Agregar Producto) se elimina
    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Barra de Búsqueda */}
            <div className="flex-1">
                <div className="relative w-full sm:w-[250px] lg:w-[300px]">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Buscar productos por nombre..."
                        value={(table.getColumn("producto_nombre")?.getFilterValue() as string) ?? ""}
                        onChange={(event) =>
                            table.getColumn("producto_nombre")?.setFilterValue(event.target.value)
                        }
                        className="pl-8"
                    />
                </div>
            </div>

            {/* Acciones Globales */}
            <div className="flex items-center space-x-2">
                <Button
                    onClick={onDeleteSelected}
                    variant="destructive"
                    disabled={selectedRowsCount === 0}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Eliminar Seleccionados
                </Button>
                <Button
                    onClick={onClearCart}
                    variant="outline"
                    className="text-destructive border-destructive hover:bg-destructive/10"
                    disabled={estaVacio}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Vaciar Carrito
                </Button>
            </div>
        </div>
    )
}