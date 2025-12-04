"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Devolucion } from "@/types";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Eye, MoreHorizontal, Trash, Pencil } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { formatBoliviaDate } from "@/lib/utils/date";

export const getColumns = (
    onView: (devolucion: Devolucion) => void,
    onEdit: (devolucion: Devolucion) => void,
    onDelete: (devolucion: Devolucion) => void
): ColumnDef<Devolucion>[] => [
        {
            accessorKey: "id",
            header: "ID",
        },
        {
            accessorKey: "motivo",
            header: "Motivo",
        },
        {
            accessorKey: "estado",
            header: "Estado",
            cell: ({ row }) => {
                const estado = row.getValue("estado") as string;
                let variant: "default" | "secondary" | "destructive" | "outline" = "default";

                switch (estado) {
                    case 'pendiente': variant = "outline"; break;
                    case 'aprobado': variant = "default"; break; // Greenish usually
                    case 'rechazado': variant = "destructive"; break;
                }

                return <Badge variant={variant} className="capitalize">{estado}</Badge>;
            },
        },
        {
            accessorKey: "estadoStockDevuelto",
            header: "Estado Stock",
            cell: ({ row }) => {
                const estado = row.getValue("estadoStockDevuelto") as string;
                return <span className="capitalize">{estado?.replace('_', ' ')}</span>;
            }
        },
        {
            accessorKey: "pedido.id",
            header: "Pedido ID",
            cell: ({ row }) => {
                const pedido = row.original.pedido;
                return pedido ? `#${pedido.id}` : "-";
            }
        },
        {
            accessorKey: "ventaPos.id",
            header: "Venta POS ID",
            cell: ({ row }) => {
                const venta = row.original.ventaPos;
                return venta ? `#${venta.id}` : "-";
            }
        },
        {
            accessorKey: "fecha",
            header: "Fecha",
            cell: ({ row }) => {
                return formatBoliviaDate(row.getValue("fecha") || new Date(), "dd/MM/yyyy HH:mm");
            },
        },
        {
            id: "actions",
            cell: ({ row }) => {
                const devolucion = row.original;

                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="h-8 w-8 p-0">
                                <span className="sr-only">Abrir menú</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => onView(devolucion)}>
                                <Eye className="mr-2 h-4 w-4" />
                                <span className="ml-2">Ver detalles</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onEdit(devolucion)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                <span className="ml-2">Editar</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => onDelete(devolucion)}>
                                <Trash className="mr-2 h-4 w-4" />
                                <span className="ml-2">Eliminar</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];
