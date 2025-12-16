'use client'
import { Metadata } from "next"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger, } from "@/components/ui/tabs"
import { Overview } from "./_components/overview"
import { LowStockProducts } from "./_components/recent-sales"
import { AnalyticsTab } from "./_components/analytics-tab"
import { ReportsTab } from "./_components/reports-tab"
import { NotificationsTab } from "./_components/notifications-tab"
import { useEffect, useState } from "react"
import { ReporteCompleto } from "@/types"
import { productosService } from "@/features/productos/services/productos.service"
import { Package, AlertTriangle, XCircle, DollarSign } from "lucide-react"

export default function DashboardPage() {
    const [reporte, setReporte] = useState<ReporteCompleto | null>(null);

    useEffect(() => {
        const fetchReporte = async () => {
            try {
                const data = await productosService.getReporteCompleto();
                setReporte(data);
            } catch (error) {
                console.error("Error fetching report:", error);
            }
        };
        fetchReporte();
    }, []);

    if (!reporte) {
        return <div className="p-8">Cargando dashboard...</div>;
    }

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard de Inventario</h2>
                <div className="flex items-center space-x-2">
                    <Button>Descargar Reporte</Button>
                </div>
            </div>
            <Tabs defaultValue="overview" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="overview">Resumen</TabsTrigger>
                    <TabsTrigger value="analytics">Analíticas</TabsTrigger>
                    <TabsTrigger value="reports">Reportes</TabsTrigger>
                    <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Total Productos
                                </CardTitle>
                                <Package className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{reporte.resumen.total_productos}</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Valor Inventario
                                </CardTitle>
                                <DollarSign className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    ${reporte.resumen.valor_total_inventario.toLocaleString()}
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Stock Bajo</CardTitle>
                                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{reporte.resumen.total_stock_bajo}</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Agotados
                                </CardTitle>
                                <XCircle className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{reporte.resumen.total_agotados}</div>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                        <Card className="col-span-4">
                            <CardHeader>
                                <CardTitle>Productos por Categoría</CardTitle>
                            </CardHeader>
                            <CardContent className="pl-2">
                                <Overview data={reporte.resumen.productos_por_categoria} />
                            </CardContent>
                        </Card>
                        <Card className="col-span-3">
                            <CardHeader>
                                <CardTitle>Productos con Stock Bajo/Agotado</CardTitle>
                                <CardDescription>
                                    Hay {reporte.resumen.total_stock_bajo + reporte.resumen.total_agotados} productos que requieren atención.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <LowStockProducts products={reporte.detalle.filter(p => p.stock_actual <= p.umbral_minimo).slice(0, 5)} />
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
                <TabsContent value="analytics" className="space-y-4">
                    <AnalyticsTab />
                </TabsContent>
                <TabsContent value="reports" className="space-y-4">
                    <ReportsTab />
                </TabsContent>
                <TabsContent value="notifications" className="space-y-4">
                    <NotificationsTab />
                </TabsContent>
            </Tabs>
        </div>
    )
}
