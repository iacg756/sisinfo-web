"use client"

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Usuario } from "@/types";
import { DataTableRowActions } from "@/components/shared/DataTable/DataTableRowActions";
import { ImageIcon, UserIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export const getColumns = (
    onEdit: (usuario: Usuario) => void,
    onDelete: (usuario: Usuario) => void
): ColumnDef<Usuario>[] => [
        {
            id: "imagen",
            header: "Imagen",
            cell: ({ row }) => (
                <div className="w-10 h-10">
                    {row.original.foto_url ? (
                        <Image
                            src={row.original.foto_url}
                            alt={row.original.nombre}
                            width={40}
                            height={40}
                            className="rounded-md object-cover border"
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-md border bg-muted flex items-center justify-center">
                            <ImageIcon className="h-4 w-4 text-muted-foreground" />
                        </div>
                    )}
                </div>
            ),
            enableSorting: false,
        },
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
            accessorKey: "ci",
            header: "CI",
        },
        {
            accessorKey: "nombre",
            header: "Nombre",
        },
        {
            accessorKey: "email",
            header: "Email",
        },
        {
            accessorKey: "telefono",
            header: "Telefono",
        },
        {
            accessorKey: "direccion",
            header: "Dirección",
        },
        {
            accessorFn: row => row.rol.nombre,
            id: "rol",
            header: "Rol",
            cell: ({ row }) => {
                return (
                    <Badge variant="default">
                        {row.original.rol.nombre}
                    </Badge>
                );
            },
            filterFn: (row, id, value) => {
                return value.includes(row.getValue(id));
            },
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
            cell: ({ row }) => <DataTableRowActions
                row={row.original}
                onEdit={onEdit}
                onDelete={onDelete}
                copyIdText="Copiar ID de Usuario"
                CopyIdIcon={UserIcon}
            />,
        },
    ]
