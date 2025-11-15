"use client"

import {ColumnDef} from "@tanstack/react-table";
import {Checkbox} from "@/components/ui/checkbox";
import {Proveedor} from "@/types";
import {DataTableRowActions} from "@/components/shared/DataTable/DataTableRowActions";
import {Tag} from "lucide-react";

export const getColumns = (
    onEdit: (proveedor: Proveedor) => void,
    onDelete: (proveedor: Proveedor) => void
): ColumnDef<Proveedor>[] => [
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
        accessorKey: "nombre",
        header: "Nombre",
    },
    {
        accessorKey: "telefono",
        header: "Teléfono",
    },
    {
        accessorKey: "email",
        header: "Email",
    },
    {
        accessorKey: "direccion",
        header: "Dirección",
    },
    {
        id: "actions",
        cell: ({row}) => <DataTableRowActions
            row={row.original}
            onEdit={onEdit}
            onDelete={onDelete}
            copyIdText="Copiar ID de Proveedor"
            CopyIdIcon={Tag}
        />,
    },
]
