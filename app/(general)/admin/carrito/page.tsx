"use client"

import { useState } from "react"
import { useCarrito } from "@/features/adminUsuario/carrito/hooks/useCarrito"
import { CarritoTable } from "@/features/adminUsuario/carrito/components/carritoTable/CarritoTable"
import { CreateCarritoDialog } from "@/features/adminUsuario/carrito/components/CreateCarritoDialog"
import { EditCarritoDialog } from "@/features/adminUsuario/carrito/components/EditCarritoDialog"
import { DeleteCarritoDialog } from "@/features/adminUsuario/carrito/components/DeleteCarritoDialog"

import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export default function CarritoPage() {
  const {
    detallesCarrito,
    agregarProducto,
    actualizarCantidad,
    eliminarProducto,
    reloadCarrito,
    loading,
    error,
  } = useCarrito()

  const [detalleEditar, setDetalleEditar] = useState(null)
  const [detalleEliminar, setDetalleEliminar] = useState(null)
  const [openCreate, setOpenCreate] = useState(false)

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin w-6 h-6 mr-2" />
        Cargando carrito...
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 text-red-600">
        Error: {error}
        <Button onClick={reloadCarrito} variant="outline" className="ml-2">
          Reintentar
        </Button>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Carrito</h1>
        <Button onClick={() => setOpenCreate(true)}>Agregar producto</Button>
      </div>

      {/* Tabla */}
      <CarritoTable
        data={detallesCarrito}
        handleCreate={() => setOpenCreate(true)}
        onEdit={(detalle) => setDetalleEditar(detalle)}
        onDelete={(detalle) => setDetalleEliminar(detalle)}
      />

      {/* Diálogos */}
      {openCreate && (
        <CreateCarritoDialog
          onCreate={async (productoId, cantidad) => {
            await agregarProducto(productoId, cantidad)
            setOpenCreate(false)
          }}
        />
      )}

      {detalleEditar && (
        <EditCarritoDialog
          detalle={detalleEditar}
          onUpdate={async (detalleId, cantidad) => {
            await actualizarCantidad(detalleId, cantidad)
          }}
          onClose={() => setDetalleEditar(null)}
        />
      )}

      {detalleEliminar && (
        <DeleteCarritoDialog
          detalle={detalleEliminar}
          onDelete={async (detalleId) => {
            await eliminarProducto(detalleId)
          }}
          onClose={() => setDetalleEliminar(null)}
        />
      )}
    </div>
  )
}
