"use client"

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Producto } from "@/types";
import { ProductosTableRowActions } from "./ProductosTableRowActions";
import { Badge } from "@/components/ui/badge";

export const getColumns = (
    onEdit: (producto: Producto) => void,
    onDelete: (producto: Producto) => void
): ColumnDef<Producto>[] => [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Seleccionar todos"
            />
        ),
        cell: ({ row }) => (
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
        accessorKey: "nombre",
        header: "Nombre",
    },
    {
        accessorKey: "descripcion",
        header: "Descripción",
    },
    {
        accessorKey: "precio",
        header: "Precio",
        cell: ({ row }) => `Bs. ${row.original.precio}`,
    },
    {
        accessorKey: "stock",
        header: "Stock",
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
        accessorFn: row => row.disponibilidad ? "Disponible" : "Agotado",
        id: "disponibilidad",
        header: "Disponibilidad",
        cell: ({ row }) => (
            <Badge variant={row.original.disponibilidad ? "default" : "secondary"}>
                {row.original.disponibilidad ? "Disponible" : "Agotado"}
            </Badge>
        ),
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id))
        }
    },
    {
        accessorFn: row => row.creador?.nombre || 'N/A',
        id: 'creator',
        header: "Creador",
    },
    {
        accessorFn: row => new Date(row.creadoEn).toLocaleDateString(),
        id: 'createdAt',
        header: "Creado En",
    },
    {
        id: "actions",
        cell: ({ row }) => <ProductosTableRowActions row={row.original} onEdit={onEdit} onDelete={onDelete} />,
    },
]
