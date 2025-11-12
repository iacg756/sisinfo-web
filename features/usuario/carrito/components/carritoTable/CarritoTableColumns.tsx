import { ColumnDef } from "@tanstack/react-table"
import { Detalle_Carrito } from "@/types"
import { CarritoTableRowActions } from "./CarritoTableRowActions"
import { QuantitySelector } from "./QuantitySelector"
import { Checkbox } from "@/components/ui/checkbox"

interface CarritoColumnsProps {
    onDelete: (detalle: Detalle_Carrito) => void
    onUpdateQuantity: (detalleId: number, newQuantity: number) => void
    loadingDetailId: number | null // Para deshabilitar la fila o el selector mientras se actualiza
}

export const getCarritoColumns = ({
    onDelete,
    onUpdateQuantity,
    loadingDetailId,
}: CarritoColumnsProps): ColumnDef<Detalle_Carrito>[] => [
    {
        id: "select",
        header: ({ table }) => (
            <div className="text-center">
                <Checkbox
                    checked={table.getIsAllPageRowsSelected()}
                    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                    aria-label="Select all"
                />
            </div>
        ),
        cell: ({ row }) => (
            <div className="text-center">
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            </div>
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "id",
        header: () => <div className="text-center">Item</div>,
        cell: ({ row }) => {
            // Item (el número de registro)
            return <div className="font-medium text-center">{row.index + 1}</div>
        },
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "producto_nombre", // Usar un accessorKey simple para el filtro en la Toolbar
        header: () => <div className="text-center">Producto</div>,
        accessorFn: (row) => row.producto.nombre,
        cell: ({ row }) => {
            const producto = row.original.producto
            return (
                <div className="flex items-center space-x-3 min-w-[200px]">
                    {/* Muestra la imagen del producto */}
                    <img
                        src={producto.foto_url || `https://placehold.co/64x64/000000/FFFFFF?text=${producto.nombre.substring(0, 1)}`}
                        alt={producto.nombre}
                        className="h-16 w-16 object-cover rounded-md"
                        onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = `https://placehold.co/64x64/94A3B8/FFFFFF?text=IMG`;
                        }}
                    />
                    {/* Nombre del producto */}
                    <div className="flex flex-col">
                        <span className="font-medium text-sm md:text-base">{producto.nombre}</span>
                        {producto.descripcion && (
                            <span className="text-xs text-muted-foreground line-clamp-1 hidden sm:block">
                                {producto.descripcion}
                            </span>
                        )}
                    </div>
                </div>
            )
        },
    },
    {
        accessorKey: "producto.precio",
        header: () => <div className="text-center">Precio Unitario</div>,
        cell: ({ row }) => {
            const precio = row.original.producto.precio
            // Precio (muestra el precio unitario del producto)
            return <div className="text-center font-mono">${precio.toFixed(2)}</div>
        },
    },
    {
        accessorKey: "cantidad",
        header: () => <div className="text-center">Cantidad</div>,
        cell: ({ row }) => {
            // Cantidad (permite seleccionar la cantidad con botones)
            const detalle = row.original
            const isDisabled = loadingDetailId === detalle.id

            return (
                <div className="text-center w-full flex justify-center">
                    <QuantitySelector
                        detalle={detalle}
                        onUpdateQuantity={onUpdateQuantity}
                        disabled={isDisabled}
                    />
                </div>
            )
        },
        enableSorting: false,
    },
    {
        id: "total",
        header: () => <div className="text-center">Total</div>,
        cell: ({ row }) => {
            const detalle = row.original
            const total = detalle.producto.precio * detalle.cantidad
            // Total (se calcula como el precio base por la cantidad ingresada)
            return <div className="font-semibold text-center font-mono">${total.toFixed(2)}</div>
        },
        enableSorting: false,
    },
    {
        id: "actions",
        header: () => <div className="text-center">Acciones</div>,
        cell: ({ row }) => {
            // Acciones (permite eliminar un producto del registro)
            const detalle = row.original
            return (
                <div className="text-center">
                    <CarritoTableRowActions
                        detalle={detalle}
                        onDelete={onDelete} // Llama a la función que abre el diálogo de confirmación
                    />
                </div>
            )
        },
        enableSorting: false,
        enableHiding: false,
    },
]