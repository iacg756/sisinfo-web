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
            accessorKey: "id",
            header: "ID",
        },
        {
            accessorFn: row => row.cliente?row.cliente.nombre:{},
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
            accessorKey: "notas",
            header: "Notas",
            cell: ({ row }) => (
                <span className="truncate max-w-[150px] block" title={row.original.notas}>
                    {row.original.notas || '-'}
                </span>
            )
        },
        {
            id: "ubicacion",
            header: "Ubicación",
            cell: ({ row }) => {
                const { latitud, longitud } = row.original;
                if (!latitud || !longitud) return <span className="text-muted-foreground">-</span>;
                
                return (
                    <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${latitud},${longitud}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-cyan-600 hover:text-cyan-800"
                        title="Ver en mapa"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    </a>
                )
            }
        },
        {
            accessorKey: "total",
            header: "Total",
            cell: ({ row }) => `Bs. ${Number(row.original?.total_final || 0).toFixed(2)}`,
        },
        {
            accessorKey: "fecha_entrega",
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
