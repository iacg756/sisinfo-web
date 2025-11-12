"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Detalle_Carrito } from "@/types"

interface EditCarritoDialogProps {
  detalle: Detalle_Carrito | null
  onUpdate: (detalleId: number, cantidad: number) => Promise<void> | void
  onClose: () => void
}

export function EditCarritoDialog({ detalle, onUpdate, onClose }: EditCarritoDialogProps) {
  const [cantidad, setCantidad] = useState(detalle?.cantidad ?? 1)
  const [loading, setLoading] = useState(false)

  if (!detalle) return null

  const handleUpdate = async () => {
    setLoading(true)
    try {
      await onUpdate(detalle.id, cantidad)
      onClose()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={!!detalle} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar cantidad</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label>Producto</Label>
            <p className="font-medium">{detalle.producto.nombre}</p>
          </div>
          <div>
            <Label htmlFor="cantidad">Cantidad</Label>
            <Input
              id="cantidad"
              type="number"
              min={1}
              value={cantidad}
              onChange={(e) => setCantidad(Number(e.target.value))}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleUpdate} disabled={loading}>
            {loading ? "Guardando..." : "Guardar cambios"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
