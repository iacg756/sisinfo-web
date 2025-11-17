"use client"

import {ColumnDef} from "@tanstack/react-table";
import {Checkbox} from "@/components/ui/checkbox";
import {Lote} from "@/types";
import {DataTableRowActions} from "@/components/shared/DataTable/DataTableRowActions";
import {Badge} from "@/components/ui/badge";

export const getColumns = (
    onEdit: (lote: Lote) => void,
    onDelete: (lote: Lote) => void
): ColumnDef<Lote>[] => [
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
        accessorKey: "codigoLote",
        header: "Código de Lote",
    },
    {
        accessorFn: row => row.producto.nombre,
        id: "producto",
        header: "Producto",
    },
    {
        accessorKey: "cantidad",
        header: "Cantidad",
    },
    {
        accessorKey: "fechaIngreso",
        header: "Fecha de Ingreso",
        cell: ({row}) => new Date(row.original.fechaIngreso).toLocaleDateString(),
    },
    {
        accessorKey: "fechaVencimiento",
        header: "Fecha de Vencimiento",
        cell: ({row}) => row.original.fechaVencimiento ? new Date(row.original.fechaVencimiento).toLocaleDateString() : 'N/A',
    },
    {
        accessorKey: "esta_vencido",
        header: "Estado",
        cell: ({row}) => {
            const vencido = row.original.esta_vencido;
            let variant: "default" | "secondary" | "destructive";
            let text: string;
            if (vencido) {
                text = "Vencido"
                variant = "secondary";
            } else {
                text = "Vigente"
                variant = "default";
            }

            return (
                <Badge variant={variant}>
                    {text}
                </Badge>
            );
        },
    },
    {
        id: "actions",
        cell: ({row}) => <DataTableRowActions
            row={row.original}
            onEdit={onEdit}
            onDelete={onDelete}
            copyIdText="Copiar ID de Lote"
        />,
    },
]
