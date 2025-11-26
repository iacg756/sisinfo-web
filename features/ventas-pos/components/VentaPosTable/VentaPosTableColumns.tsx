"use client"

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Venta_POS } from "@/types";
import { DataTableRowActions } from "@/components/shared/DataTable/DataTableRowActions";
import { ShoppingCart } from "lucide-react";
import { formatBoliviaDate } from "@/lib/utils/date";

export const getColumns = (
    onDelete: (venta: Venta_POS) => void,
    onView?: (venta: Venta_POS) => void
): ColumnDef<Venta_POS>[] => [
        {
            accessorKey: "id",
            header: "ID",
        },
        {
            accessorFn: row => row.vendedor.nombre,
            id: "vendedor",
            header: "Vendedor",
        },
        {
            accessorKey: "creadoEn",
            header: "Fecha de Creación",
            cell: ({ row }) => formatBoliviaDate(row.original.creadoEn, "dd/MM/yyyy HH:mm"),
        },
        {
            accessorKey: "total",
            header: "Total",
            cell: ({ row }) => {
                const amount = parseFloat(row.getValue("total"))
                const formatted = new Intl.NumberFormat("es-BO", {
                    style: "currency",
                    currency: "BOB",
                }).format(amount)

                return <div className="font-medium">{formatted}</div>
            },
        },
        {
            accessorFn: row => row.detalles?.length || 0,
            id: "cantidadProductos",
            header: "Productos",
        },
        {
            id: "actions",
            cell: ({ row }) => <DataTableRowActions
                row={row.original}
                onView={onView}
                onDelete={onDelete}
                copyIdText="Copiar ID de Venta"
                CopyIdIcon={ShoppingCart}
            />,
        },
    ]
