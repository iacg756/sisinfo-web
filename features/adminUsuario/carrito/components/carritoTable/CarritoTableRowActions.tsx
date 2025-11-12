// features/carrito/components/CarritoTable/CarritoTableRowActions.tsx
"use client"

import { MoreHorizontal, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Detalle_Carrito } from "@/types"

interface CarritoTableRowActionsProps {
  detalle: Detalle_Carrito
  onEdit?: (detalle: Detalle_Carrito) => void
  onDelete?: (detalle: Detalle_Carrito) => void
}

export function CarritoTableRowActions({
  detalle,
  onEdit,
  onDelete,
}: CarritoTableRowActionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Abrir menú</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => onEdit?.(detalle)}
          className="flex items-center"
        >
          <Edit className="mr-2 h-4 w-4" />
          Editar cantidad
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onDelete?.(detalle)}
          className="flex items-center text-destructive"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}