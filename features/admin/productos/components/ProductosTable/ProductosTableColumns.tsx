"use client"

import {ColumnDef} from "@tanstack/react-table";
import {Checkbox} from "@/components/ui/checkbox";
import {Producto} from "@/types";
import {Badge} from "@/components/ui/badge";
import {DataTableRowActions} from "@/components/shared/DataTable/DataTableRowActions";
import {ShoppingBag} from "lucide-react";

export const getColumns = (
    onEdit: (producto: Producto) => void,
    onDelete: (producto: Producto) => void
): ColumnDef<Producto>[] => [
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
        accessorKey: "codigo",
        header: "Código",
    },
    {
        accessorKey: "nombre",
        header: "Nombre",
    },
    {
        accessorKey: "descripcion",
        header: "Descripción",
        cell: ({row}) => (
            <div className="max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">
                {row.original.descripcion}
            </div>
        ),
    },
    {
        accessorKey: "precio",
        header: "Precio",
        cell: ({row}) => `Bs. ${row.original.precio}`,
    },
    {
        accessorFn: row => row.categoria.nombre,
        id: "categoria",
        header: "Categoría",
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id))
        },
    },
    {
        accessorFn: row => row.proveedor.nombre,
        accessorKey: "proveedor",
        header: "Proveedor",
    },
    {
        accessorFn: row => row.estado_disponibilidad == "disponible" ? "disponible" : "agotado",
        id: "estado_disponibilidad",
        header: "Disponibilidad",
        cell: ({row}) => (
            <Badge variant={row.original.estado_disponibilidad == "disponible" ? "default" : "secondary"}>
                {row.original.estado_disponibilidad == "disponible" ? "Disponible" : "Agotado"}
            </Badge>
        ),
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id))
        }
    },
    {
        accessorKey: "stock",
        header: "Stock",
    },
    {
        accessorKey: "umbral_minimo",
        header: "Umbral Mínimo",
    },
    {
        id: "actions",
        cell: ({row}) => <DataTableRowActions
            row={row.original}
            onEdit={onEdit}
            onDelete={onDelete}
            copyIdText="Copiar ID de Producto"
            CopyIdIcon={ShoppingBag}
        />,
    },
]
