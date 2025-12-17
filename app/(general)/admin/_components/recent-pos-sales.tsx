import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { ReporteVentasPosDetalle } from "@/types"
import { Badge } from "@/components/ui/badge"
import { formatBoliviaDate } from "@/lib/utils/date"

interface RecentPosSalesProps {
    sales: ReporteVentasPosDetalle[];
}

export function RecentPosSales({ sales }: RecentPosSalesProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Vendedor</TableHead>
                    <TableHead>Fecha</TableHead>
                              <TableHead>Estado</TableHead>
                              <TableHead className="text-right">Total</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {sales.map((sale) => (
                              <TableRow key={sale.id}>
                                <TableCell className="font-medium">#{sale.id}</TableCell>
                                <TableCell>{sale.vendedor}</TableCell>
                                <TableCell>{formatBoliviaDate(sale.fecha, "dd/MM/yy HH:mm")}</TableCell>
                                <TableCell>
                                  <Badge variant={sale.estado === 'completada' ? 'default' : 'destructive'} className="capitalize">
                                    {sale.estado}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-right">Bs. {sale.total.toFixed(2)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>    )
}

