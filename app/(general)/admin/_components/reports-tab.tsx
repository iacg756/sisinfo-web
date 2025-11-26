import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

const reports = [
    {
        id: "REP-001",
        name: "Reporte Mensual de Ventas",
        date: "2024-05-01",
        status: "Completado",
        size: "2.4 MB",
    },
    {
        id: "REP-002",
        name: "Inventario Bajo Stock",
        date: "2024-05-02",
        status: "Completado",
        size: "1.1 MB",
    },
    {
        id: "REP-003",
        name: "Rendimiento de Empleados",
        date: "2024-05-03",
        status: "Procesando",
        size: "-",
    },
    {
        id: "REP-004",
        name: "Auditoría de Sistema",
        date: "2024-04-30",
        status: "Fallido",
        size: "0 KB",
    },
    {
        id: "REP-005",
        name: "Ventas por Región",
        date: "2024-05-01",
        status: "Completado",
        size: "5.6 MB",
    },
]

export function ReportsTab() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Reportes Generados</CardTitle>
                <CardDescription>
                    Descarga los últimos reportes del sistema.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">ID</TableHead>
                            <TableHead>Nombre</TableHead>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead className="text-right">Acción</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {reports.map((report) => (
                            <TableRow key={report.id}>
                                <TableCell className="font-medium">{report.id}</TableCell>
                                <TableCell>{report.name}</TableCell>
                                <TableCell>{report.date}</TableCell>
                                <TableCell>
                                    <Badge variant={report.status === "Completado" ? "secondary" : report.status === "Fallido" ? "destructive" : "outline"}>
                                        {report.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {report.status === "Completado" ? (
                                        <Button variant="ghost" size="sm">
                                            <Download className="mr-2 h-4 w-4" />
                                            Descargar
                                        </Button>
                                    ) : (
                                        <span className="text-muted-foreground text-sm">-</span>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
