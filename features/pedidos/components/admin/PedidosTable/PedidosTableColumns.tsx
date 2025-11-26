"use client"

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Pedido } from "@/types";
import { Badge } from "@/components/ui/badge";
import { DataTableRowActions } from "@/components/shared/DataTable/DataTableRowActions";
import { Truck } from "lucide-react";

export const getColumns = (
    onEdit: (pedido: Pedido) => void,
    onDelete: (pedido: Pedido) => void,
    onView: (pedido: Pedido) => void
): ColumnDef<Pedido>[] => [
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
            accessorFn: row => row.cliente.nombre,
            id: "cliente",
            header: "Cliente",
        },
        {
            accessorFn: row => row.repartidor?.nombre || 'No asignado',
            id: "repartidor",
            header: "Repartidor",
        },
        {
            accessorKey: "estado",
            header: "Estado",
            cell: ({ row }) => {
                const estado = row.original.estado;
                let variant: "default" | "secondary" | "destructive" | "outline" = "secondary";
                if (estado === 'entregado') variant = 'default';
                if (estado === 'cancelado') variant = 'destructive';
                if (estado === 'en_camino') variant = 'outline';

                return <Badge variant={variant} className={"capitalize"}>{estado.split('_').join(' ')}</Badge>
            }
        },
        {
            accessorKey: "total",
            header: "Total",
            cell: ({ row }) => `Bs. ${Number(row.original?.total_final || 0).toFixed(2)}`,
        },
        {
            accessorKey: "fecha_entrega_programada",
            header: "Fecha de Entrega",
            cell: ({ row }) => row.original.fecha_entrega_programada ? new Date(row.original.fecha_entrega_programada).toLocaleDateString() : 'No programada'
        },
        {
            accessorKey: "tipo_entrega",
            header: "Tipo de Entrega",
            cell: ({ row }) => <p className={"capitalize"}> {row.original.tipo_entrega.split('_').join(' ')}</p>,
        },
        {
            id: "actions",
            cell: ({ row }) => <DataTableRowActions
                row={row.original}
                onEdit={onEdit}
                onDelete={onDelete}
                onView={onView}
                copyIdText="Copiar ID del Pedido"
                CopyIdIcon={Truck}
            />,
        },
    ]
