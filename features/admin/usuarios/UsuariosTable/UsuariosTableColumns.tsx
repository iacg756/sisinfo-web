"use client"

import {ColumnDef} from "@tanstack/react-table";
import {ShieldIcon} from "lucide-react";

import {Checkbox} from "@/components/ui/checkbox";
import {Usuario} from "@/lib/types";
import {UsuariosTableRowActions} from "./UsuariosTableRowActions";

export const roles = [
    {
        value: "cliente",
        label: "Client",
        icon: ShieldIcon,
    },
    {
        value: "administrador",
        label: "Administrator",
        icon: ShieldIcon,
    },
]

export const columns: ColumnDef<Usuario>[] = [
    {
        id: "select",
        header: ({table}) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({row}) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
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
        header: "Name",
    },
    {
        accessorKey: "email",
        header: "Email",
    },
    {
        accessorKey: "telefono",
        header: "Phone",
    },
    {
        accessorKey: "direccion",
        header: "Address",
    },
    {
        accessorFn: row => row.rol.nombre,
        id: "role",
        header: "Role",
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id))
        },
    },
    {
        accessorFn: row => row.creador?.nombre || 'N/A',
        id: 'creator',
        header: "Creator",
    },
    {
        accessorFn: row => new Date(row.creadoEn).toLocaleDateString(),
        id: 'createdAt',
        header: "Created At",
    },
    {
        id: "actions",
        cell: ({row}) => <UsuariosTableRowActions row={row}/>,
    },
]
