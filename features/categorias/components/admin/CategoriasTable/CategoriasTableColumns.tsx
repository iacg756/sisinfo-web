"use client"

import {ColumnDef} from "@tanstack/react-table";
import {Checkbox} from "@/components/ui/checkbox";
import {Categoria} from "@/types";
import {DataTableRowActions} from "@/components/shared/DataTable/DataTableRowActions";
import {Tag} from "lucide-react";

export const getColumns = (
    onEdit: (categoria: Categoria) => void,
    onDelete: (categoria: Categoria) => void
): ColumnDef<Categoria>[] => [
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
        accessorKey: "descripcion",
        header: "Descripción",
    },
    {
        id: "actions",
        cell: ({row}) => <DataTableRowActions
            row={row.original}
            onEdit={onEdit}
            onDelete={onDelete}
            copyIdText="Copiar ID de Categoria"
            CopyIdIcon={Tag}
        />,
    },
]
