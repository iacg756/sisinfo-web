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
import { Categoria } from "@/types";

interface DataTableRowActionsProps {
    row: Categoria;
    onEdit: (categoria: Categoria) => void;
    onDelete: (categoria: Categoria) => void;
}

export function CategoriasTableRowActions({ row, onEdit, onDelete }: DataTableRowActionsProps) {
    const categoria = row;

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
                    onClick={() => navigator.clipboard.writeText(categoria.id.toString())}
                >
                    <Tag className="mr-2 h-4 w-4" />
                    Copiar ID de Categoria
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onEdit(categoria)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDelete(categoria)}>
                    <TrashIcon className="mr-2 h-4 w-4" />
                    Eliminar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
