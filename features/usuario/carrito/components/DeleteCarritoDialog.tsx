"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Detalle_Carrito } from "@/types"

interface DeleteCarritoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  detalle: Detalle_Carrito | null;
  loading: boolean;
  onDelete: () => Promise<void> | void;
}

export function DeleteCarritoDialog({ open, onOpenChange, detalle, loading, onDelete }: DeleteCarritoDialogProps) {

  if (!detalle) return null

  const handleDelete = async () => {
    await onDelete();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Eliminar producto del carrito</DialogTitle>
        </DialogHeader>
        <p>¿Seguro que deseas eliminar <b>{detalle.producto.nombre}</b> del carrito?</p>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>Cancelar</Button>
          <Button variant="destructive" onClick={handleDelete} disabled={loading}>
            {loading ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
