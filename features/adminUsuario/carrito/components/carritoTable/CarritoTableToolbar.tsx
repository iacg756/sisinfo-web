// features/carrito/components/CarritoTable/CarritoTableToolbar.tsx
"use client"

import { Table } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Filter } from "lucide-react"
import { Detalle_Carrito } from "@/types"

interface CarritoTableToolbarProps {
  table: Table<Detalle_Carrito>
  handleCreate: () => void
}

export function CarritoTableToolbar({
  table,
  handleCreate,
}: CarritoTableToolbarProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar productos..."
            value={(table.getColumn("producto.nombre")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("producto.nombre")?.setFilterValue(event.target.value)
            }
            className="pl-8 w-[250px] lg:w-[300px]"
          />
        </div>
        {/* Podemos agregar más filtros después */}
      </div>
      <div className="flex items-center space-x-2">
        <Button onClick={handleCreate} className="ml-auto">
          <Plus className="mr-2 h-4 w-4" />
          Agregar Producto
        </Button>
      </div>
    </div>
  )
}