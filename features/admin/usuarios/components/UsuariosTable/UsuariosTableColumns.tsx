"use client"

import {ColumnDef} from "@tanstack/react-table";
import {ShieldIcon} from "lucide-react";

import {Checkbox} from "@/components/ui/checkbox";
import {Usuario} from "@/types";
import {UsuariosTableRowActions} from "./UsuariosTableRowActions";

export const roles = [
    {
        value: "Cliente",
        label: "Cliente",
        icon: ShieldIcon,
    },
    {
        value: "Administrador",
        label: "Administrador",
        icon: ShieldIcon,
    },
]

export const getColumns = (
    onEdit: (usuario: Usuario) => void,
    onDelete: (usuario: Usuario) => void
): ColumnDef<Usuario>[] => [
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
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id))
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
        cell: ({row}) => <UsuariosTableRowActions row={row.original} onEdit={onEdit} onDelete={onDelete}/>,
    },
]
