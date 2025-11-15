"use client"

import { Edit, MoreHorizontal, TrashIcon, Eye } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import * as React from "react";

interface DataTableRowActionsProps<TData extends { id: number | string }> {
    row: TData;
    onEdit?: (row: TData) => void;
    onView?: (row: TData) => void;
    onDelete?: (row: TData) => void;
    copyIdText?: string;
    CopyIdIcon?: React.ElementType;
    children?: React.ReactNode;
}

export function DataTableRowActions<TData extends { id: number | string }>({
    row,
    onEdit,
    onView,
    onDelete,
    copyIdText,
    CopyIdIcon,
    children
}: DataTableRowActionsProps<TData>) {
    const hasActions = onEdit || onView || onDelete || copyIdText || children;

    if (!hasActions) {
        return null;
    }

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
                {copyIdText && (
                    <DropdownMenuItem
                        onClick={() => navigator.clipboard.writeText(row.id.toString())}
                    >
                        {CopyIdIcon && <CopyIdIcon className="mr-2 h-4 w-4" />}
                        {copyIdText}
                    </DropdownMenuItem>
                )}
                
                {children}

                {(copyIdText || children) && (onView || onEdit || onDelete) && <DropdownMenuSeparator />}
                
                {onView && (
                    <DropdownMenuItem onClick={() => onView(row)}>
                        <Eye className="mr-2 h-4 w-4" />
                        Ver Detalles
                    </DropdownMenuItem>
                )}
                {onEdit && (
                    <DropdownMenuItem onClick={() => onEdit(row)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>
                )}
                {onDelete && (
                    <DropdownMenuItem onClick={() => onDelete(row)}>
                        <TrashIcon className="mr-2 h-4 w-4" />
                        Eliminar
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
