"use client"

import {ColumnDef} from "@tanstack/react-table";
import {Checkbox} from "@/components/ui/checkbox";
import {Orden_Compra} from "@/types";
import {Badge} from "@/components/ui/badge";
import {DataTableRowActions} from "@/components/shared/DataTable/DataTableRowActions";
import {Package, ShoppingCart} from "lucide-react";
import {formatBoliviaDate} from "@/lib/utils/date";
import {DropdownMenuItem} from "@/components/ui/dropdown-menu";

export const getColumns = (
    onDelete: (ordenCompra: Orden_Compra) => void,
    onView?: (ordenCompra: Orden_Compra) => void,
    onMarkAsReceived?: (ordenCompra: Orden_Compra) => void
): ColumnDef<Orden_Compra>[] => [
    {
        id: "select",
        header: ({table}) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Seleccionar todos"
            />
        ),
        cell: ({row}) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Seleccionar fila"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "id",
        header: "ID",
    },
    {
        accessorFn: row => row.proveedor.nombre,
        id: "proveedor",
        header: "Proveedor",
    },
    {
        accessorKey: "fechaCreacion",
        header: "Fecha de Creación",
        cell: ({row}) => formatBoliviaDate(row.original.fechaCreacion, "dd/MM/yyyy HH:mm"),
    },
    {
        accessorKey: "estado",
        header: "Estado",
        cell: ({row}) => {
            const estado = row.original.estado;
            let variant: "default" | "secondary" | "destructive" = "default";

            if (estado === "recibido") variant = "default";
            else if (estado === "pendiente") variant = "secondary";
            else if (estado === "cancelado") variant = "destructive";

            return (
                <Badge variant={variant}>
                    {estado.charAt(0).toUpperCase() + estado.slice(1)}
                </Badge>
            );
        },
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id))
        }
    },
    {
        accessorFn: row => row.detalles?.length || 0,
        id: "cantidadProductos",
        header: "Productos",
    },
    {
        id: "actions",
        cell: ({row}) => <DataTableRowActions
            row={row.original}
            onView={onView}
            onDelete={onDelete}
            copyIdText="Copiar ID de Orden"
            CopyIdIcon={ShoppingCart}
        >
            {onMarkAsReceived && row.original.estado === 'pendiente' && (
                <DropdownMenuItem onClick={() => onMarkAsReceived(row.original)}>
                    <Package className="mr-2 h-4 w-4" />
                    Marcar como Recibido
                </DropdownMenuItem>
            )}
        </DataTableRowActions>,
    },
]
