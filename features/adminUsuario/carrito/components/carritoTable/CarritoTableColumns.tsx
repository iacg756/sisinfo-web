// features/carrito/components/CarritoTable/CarritoTableColumns.tsx (actualizado)
import { ColumnDef } from "@tanstack/react-table"
import { Detalle_Carrito } from "@/types"
import { CarritoTableRowActions } from "./CarritoTableRowActions"

interface CarritoColumnsProps {
  onEdit?: (detalle: Detalle_Carrito) => void
  onDelete?: (detalle: Detalle_Carrito) => void
}

export const getCarritoColumns = ({
  onEdit,
  onDelete
}: CarritoColumnsProps): ColumnDef<Detalle_Carrito>[] => [
  {
    accessorKey: "id",
    header: "Item",
    cell: ({ row }) => {
      return <div className="font-medium">{row.index + 1}</div>
    },
  },
  {
    accessorKey: "producto.nombre",
    header: "Producto",
    cell: ({ row }) => {
      const producto = row.original.producto
      return (
        <div className="flex flex-col">
          <span className="font-medium">{producto.nombre}</span>
          {producto.descripcion && (
            <span className="text-sm text-muted-foreground">
              {producto.descripcion}
            </span>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: "producto.precio",
    header: "Precio",
    cell: ({ row }) => {
      const precio = row.original.producto.precio
      return <div>${precio.toFixed(2)}</div>
    },
  },
  {
    accessorKey: "cantidad",
    header: "Cantidad",
    cell: ({ row }) => {
      const cantidad = row.original.cantidad
      return <div className="text-center">{cantidad}</div>
    },
  },
  {
    id: "total",
    header: "Total",
    cell: ({ row }) => {
      const detalle = row.original
      const total = detalle.producto.precio * detalle.cantidad
      return <div className="font-medium">${total.toFixed(2)}</div>
    },
  },
  {
    id: "actions",
    header: "Acciones",
    cell: ({ row }) => {
      return (
        <CarritoTableRowActions
          detalle={row.original}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )
    },
  },
]