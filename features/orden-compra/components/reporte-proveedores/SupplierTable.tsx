import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ResumenProveedor } from "../../hooks/useSupplierReports";

interface SupplierTableProps {
    data: ResumenProveedor[];
}

export function SupplierTable({ data }: SupplierTableProps) {
    return (
        <Card className="print:shadow-none print:border-none">
            <CardHeader>
                <CardTitle>Detalle de Proveedores</CardTitle>
                <CardDescription>Listado detallado de métricas por proveedor.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Proveedor</TableHead>
                            <TableHead className="text-center">Total Órdenes</TableHead>
                            <TableHead className="text-center">Pendientes</TableHead>
                            <TableHead className="text-center">Recibidas</TableHead>
                            <TableHead className="text-right">Monto Estimado</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((item) => (
                            <TableRow key={item.proveedorId}>
                                <TableCell className="font-medium">{item.proveedorNombre}</TableCell>
                                <TableCell className="text-center">{item.totalOrdenes}</TableCell>
                                <TableCell className="text-center">{item.ordenesPendientes}</TableCell>
                                <TableCell className="text-center">{item.ordenesRecibidas}</TableCell>
                                <TableCell className="text-right">${parseFloat(item.totalMontoEstimado).toLocaleString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
