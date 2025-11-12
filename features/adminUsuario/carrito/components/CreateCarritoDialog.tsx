"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface CreateCarritoDialogProps {
  onCreate: (productoId: number, cantidad: number) => Promise<void> | void
}

export function CreateCarritoDialog({ onCreate }: CreateCarritoDialogProps) {
  const [open, setOpen] = useState(false)
  const [productoId, setProductoId] = useState("")
  const [cantidad, setCantidad] = useState(1)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await onCreate(Number(productoId), cantidad)
      setOpen(false)
      setProductoId("")
      setCantidad(1)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Agregar producto</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Agregar producto al carrito</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label htmlFor="productoId">ID del producto</Label>
            <Input
              id="productoId"
              type="number"
              value={productoId}
              onChange={(e) => setProductoId(e.target.value)}
              placeholder="Ingrese el ID del producto"
            />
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
          <Button onClick={handleSubmit} disabled={loading || !productoId}>
            {loading ? "Agregando..." : "Agregar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
