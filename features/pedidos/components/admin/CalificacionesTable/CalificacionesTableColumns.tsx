"use client"

import { ColumnDef } from "@tanstack/react-table";
import { Calificacion } from "@/types/calificacion.type";
import { DataTableRowActions } from "@/components/shared/DataTable/DataTableRowActions";
import { Star } from "lucide-react";
import { formatBoliviaDate } from "@/lib/utils/date";

export const getColumns = (): ColumnDef<Calificacion>[] => [
    {
        accessorKey: "id",
        header: "ID",
    },
    {
        accessorKey: "pedido.id",
        header: "Pedido ID",
        cell: ({ row }) => `#${row.original.pedido?.id}`,
    },
    {
        accessorKey: "puntaje",
        header: "Puntaje",
        cell: ({ row }) => (
            <div className="flex items-center">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span>{row.original.puntaje}</span>
            </div>
        )
    },
    {
        accessorKey: "comentario",
        header: "Comentario",
        cell: ({ row }) => (
            <span className="truncate max-w-[300px] block" title={row.original.comentario}>
                {row.original.comentario || '-'}
            </span>
        )
    },
    {
        accessorKey: "creadoEn",
        header: "Fecha",
        cell: ({ row }) => formatBoliviaDate(row.original.creadoEn, "dd/MM/yyyy HH:mm"),
    },
    {
        id: "actions",
        cell: ({ row }) => <DataTableRowActions
            row={row.original}
            copyIdText="Copiar ID"
        />,
    },
]
