import { ColumnDef } from "@tanstack/react-table";
import { Cupon_Descuento } from "@/types";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreHorizontal, Pencil, Trash } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export const getColumns = (
    onEdit: (cupon: Cupon_Descuento) => void,
    onDelete: (cupon: Cupon_Descuento) => void
): ColumnDef<Cupon_Descuento>[] => [
        {
            accessorKey: "id",
            header: "ID",
        },
        {
            accessorKey: "codigo",
            header: "Código",
        },
        {
            accessorKey: "valor",
            header: "Valor",
            cell: ({ row }) => {
                const cupon = row.original;
                return cupon.es_porcentaje ? `${cupon.valor}%` : `$${cupon.valor}`;
            },
        },
        {
            accessorKey: "es_porcentaje",
            header: "Tipo",
            cell: ({ row }) => (row.original.es_porcentaje ? "Porcentaje" : "Monto Fijo"),
        },
        {
            accessorKey: "fecha_vencimiento",
            header: "Vencimiento",
            cell: ({ row }) => {
                const date = row.original.fecha_vencimiento;
                if (!date) return "N/A";
                return format(new Date(date), "PPP", { locale: es });
            },
        },
        {
            accessorKey: "usos_disponibles",
            header: "Usos Disponibles",
            cell: ({ row }) => row.original.usos_disponibles ?? "Ilimitado",
        },
        {
            id: "actions",
            cell: ({ row }) => {
                const cupon = row.original;

                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Abrir menú</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => onEdit(cupon)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onDelete(cupon)} className="text-red-600">
                                <Trash className="mr-2 h-4 w-4" />
                                Eliminar
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];
