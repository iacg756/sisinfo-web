"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Detalle_Carrito } from "@/types"

interface DeleteCarritoDialogProps {
  detalle: Detalle_Carrito | null
  onDelete: (detalleId: number) => Promise<void> | void
  onClose: () => void
}

export function DeleteCarritoDialog({ detalle, onDelete, onClose }: DeleteCarritoDialogProps) {
  const [loading, setLoading] = useState(false)

  if (!detalle) return null

  const handleDelete = async () => {
    setLoading(true)
    try {
      await onDelete(detalle.id)
      onClose()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={!!detalle} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Eliminar producto del carrito</DialogTitle>
        </DialogHeader>
        <p>¿Seguro que deseas eliminar <b>{detalle.producto.nombre}</b> del carrito?</p>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button variant="destructive" onClick={handleDelete} disabled={loading}>
            {loading ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
