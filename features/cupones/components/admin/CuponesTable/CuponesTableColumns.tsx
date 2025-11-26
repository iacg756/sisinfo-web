import { ColumnDef } from "@tanstack/react-table";
import { Cupon_Descuento } from "@/types";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { DataTableRowActions } from "@/components/shared/DataTable/DataTableRowActions";
import { Ticket } from "lucide-react";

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
                return cupon.es_porcentaje ? `${cupon.valor}%` : `Bs. ${cupon.valor}`;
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
            cell: ({ row }) => <DataTableRowActions
                row={row.original}
                onEdit={onEdit}
                onDelete={onDelete}
                copyIdText="Copiar ID de Cupón"
                CopyIdIcon={Ticket}
            />,
        },
    ];
