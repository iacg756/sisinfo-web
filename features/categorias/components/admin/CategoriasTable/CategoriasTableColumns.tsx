"use client"

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Categoria } from "@/types";
import { DataTableRowActions } from "@/components/shared/DataTable/DataTableRowActions";
import { Tag } from "lucide-react";

export const getColumns = (
    onEdit: (categoria: Categoria) => void,
    onDelete: (categoria: Categoria) => void
): ColumnDef<Categoria>[] => [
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
            cell: ({ row }) => <DataTableRowActions
                row={row.original}
                onEdit={onEdit}
                onDelete={onDelete}
                copyIdText="Copiar ID de Categoria"
                CopyIdIcon={Tag}
            />,
        },
    ]
