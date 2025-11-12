"use client"

import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Detalle_Carrito } from "@/types"

interface CarritoTableRowActionsProps {
    detalle: Detalle_Carrito
    onDelete: (detalle: Detalle_Carrito) => void // Ahora solo necesitamos onDelete
    disabled?: boolean
}

export function CarritoTableRowActions({
    detalle,
    onDelete,
    disabled = false,
}: CarritoTableRowActionsProps) {
    return (
        <Button
            variant="destructive"
            size="icon"
            className="h-8 w-8 p-0"
            onClick={() => onDelete(detalle)}
            disabled={disabled}
            aria-label={`Eliminar producto ${detalle.producto.nombre}`}
        >
            <Trash2 className="h-4 w-4" />
        </Button>
    )
}