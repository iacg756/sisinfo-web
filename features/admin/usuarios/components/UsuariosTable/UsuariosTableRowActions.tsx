"use client"

import {Edit, MoreHorizontal, TrashIcon, UserIcon} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";
import {Usuario} from "@/types";

interface DataTableRowActionsProps {
    row: Usuario;
    onEdit: (usuario: Usuario) => void;
    onDelete: (usuario: Usuario) => void;
}

export function UsuariosTableRowActions({row, onEdit, onDelete}: DataTableRowActionsProps) {
    const user = row;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-8 w-8 p-0">
                    <span className="sr-only">Abrir Menú</span>
                    <MoreHorizontal className="h-4 w-4"/>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem
                    onClick={() => navigator.clipboard.writeText(user.id.toString())}
                >
                    <UserIcon className="mr-2 h-4 w-4"/>
                    Copiar ID de Usuario
                </DropdownMenuItem>
                <DropdownMenuSeparator/>
                <DropdownMenuItem onClick={() => onEdit(user)}>
                    <Edit className="mr-2 h-4 w-4"/>
                    Editar
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDelete(user)}>
                    <TrashIcon className="mr-2 h-4 w-4"/>
                    Eliminar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}


