"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Detalle_Carrito } from "@/types"
import { Minus, Plus } from "lucide-react"
import React from "react"

interface QuantitySelectorProps {
    detalle: Detalle_Carrito
    onUpdateQuantity: (detalleId: number, newQuantity: number) => void
    disabled?: boolean
}

export function QuantitySelector({ detalle, onUpdateQuantity, disabled = false }: QuantitySelectorProps) {
    const handleDecrement = () => {
        if (detalle.cantidad > 1) {
            onUpdateQuantity(detalle.id, detalle.cantidad - 1)
        }
    }

    const handleIncrement = () => {
        // En un caso real, se debería verificar el stock aquí, pero por ahora solo incrementamos
        onUpdateQuantity(detalle.id, detalle.cantidad + 1)
    }

    // Maneja la entrada manual para la cantidad
    const handleManualChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value, 10)
        if (!isNaN(value) && value >= 1) {
            onUpdateQuantity(detalle.id, value)
        }
    }

    return (
        <div className="flex items-center space-x-1">
            <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 p-0 shrink-0"
                onClick={handleDecrement}
                disabled={detalle.cantidad <= 1 || disabled}
                aria-label="Disminuir cantidad"
            >
                <Minus className="h-4 w-4" />
            </Button>
            <Input
                type="number"
                min={1}
                value={detalle.cantidad}
                onChange={handleManualChange}
                className="w-16 h-8 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                disabled={disabled}
                aria-label="Cantidad del producto"
            />
            <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 p-0 shrink-0"
                onClick={handleIncrement}
                disabled={disabled}
                aria-label="Aumentar cantidad"
            >
                <Plus className="h-4 w-4" />
            </Button>
        </div>
    )
}