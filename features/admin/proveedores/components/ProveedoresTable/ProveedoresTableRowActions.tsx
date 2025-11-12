"use client"

import { Edit, MoreHorizontal, TrashIcon, Tag } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Proveedor } from "@/types";

interface DataTableRowActionsProps {
    row: Proveedor;
    onEdit: (proveedor: Proveedor) => void;
    onDelete: (proveedor: Proveedor) => void;
}

export function ProveedoresTableRowActions({ row, onEdit, onDelete }: DataTableRowActionsProps) {
    const proveedor = row;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-8 w-8 p-0">
                    <span className="sr-only">Abrir Menú</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                <DropdownMenuItem
                    onClick={() => navigator.clipboard.writeText(proveedor.id.toString())}
                >
                    <Tag className="mr-2 h-4 w-4" />
                    Copiar ID de Proveedor
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onEdit(proveedor)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDelete(proveedor)}>
                    <TrashIcon className="mr-2 h-4 w-4" />
                    Eliminar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
