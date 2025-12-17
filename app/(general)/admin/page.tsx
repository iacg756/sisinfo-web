'use client'
import {
    Activity,
    CreditCard,
    DollarSign,
    Package,
    AlertTriangle,
    XCircle
} from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger, } from "@/components/ui/tabs"
import { Overview } from "./_components/overview"
import { LowStockProducts } from "./_components/recent-sales"
import { ProveedoresTab } from "./_components/proveedores-tab"
import { RecentPosSales } from "./_components/recent-pos-sales"
import { VentasPorEstadoChart } from "./_components/ventas-por-estado-chart"
import { useEffect, useState, useMemo } from "react"
import { ReporteCompleto, ReporteVentasPos } from "@/types"
import { productosService } from "@/features/productos/services/productos.service"
import { ventasPosService } from "@/features/ventas-pos/services/ventas.service"

export default function DashboardPage() {
    const [reporte, setReporte] = useState<ReporteCompleto | null>(null);
    const [reporteVentas, setReporteVentas] = useState<ReporteVentasPos | null>(null);

    useEffect(() => {
        const fetchReporte = async () => {
            try {
                const data = await productosService.getReporteCompleto();
                setReporte(data);
            } catch (error) {
                console.error("Error fetching report:", error);
            }
        };
        const fetchReporteVentas = async () => {
            try {
                const data = await ventasPosService.getReporteVentas();
                setReporteVentas(data);
            } catch (error) {
                console.error("Error fetching sales report:", error);
            }
        }
        fetchReporte();
        fetchReporteVentas();
    }, []);

    const sortedVentasDetalle = useMemo(() => {
        if (!reporteVentas?.detalle) return [];
        return [...reporteVentas.detalle].sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
    }, [reporteVentas?.detalle]);

    if (!reporte || !reporteVentas) {
        return (
            <div className="flex h-full flex-1 items-center justify-center">
                <div className="rounded-lg bg-card p-6 shadow-sm">
                    Cargando dashboard...
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            </div>
            <Tabs defaultValue="productos" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="productos">Productos</TabsTrigger>
                    <TabsTrigger value="ventas-pos">Ventas POS</TabsTrigger>
                    <TabsTrigger value="proveedores">Proveedores</TabsTrigger>
                </TabsList>
                <TabsContent value="productos" className="space-y-4">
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
                                    Bs. {reporte.resumen.valor_total_inventario.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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
                <TabsContent value="ventas-pos" className="space-y-4">
                    {/* Section 1: KPIs */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Ingresos</CardTitle>
                                <DollarSign className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    Bs. {reporteVentas.resumen.total_ingresos.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Ventas</CardTitle>
                                <CreditCard className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">+{reporteVentas.resumen.total_ventas}</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Promedio por Venta</CardTitle>
                                <Activity className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">Bs. {reporteVentas.resumen.promedio_venta.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                            </CardContent>
                        </Card>
                    </div>
                    {/* Section 2: Main Visualizations */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                        <Card className="lg:col-span-4">
                            <CardHeader>
                                <CardTitle>Ventas por Vendedor</CardTitle>
                                <CardDescription>Rendimiento de ventas por cada vendedor.</CardDescription>
                            </CardHeader>
                            <CardContent className="pl-2">
                                <Overview data={reporteVentas.resumen.ventas_por_vendedor} />
                            </CardContent>
                        </Card>
                        <Card className="lg:col-span-3">
                            <CardHeader>
                                <CardTitle>Ventas por Estado</CardTitle>
                                <CardDescription>Proporción de ventas.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <VentasPorEstadoChart data={reporteVentas.resumen.ventas_por_estado} />
                            </CardContent>
                        </Card>
                    </div>
                    {/* Section 3: Detailed Data */}
                    <div className="grid grid-cols-1">
                        <Card>
                            <CardHeader>
                                <CardTitle>Ventas Recientes</CardTitle>
                                <CardDescription>Últimas 5 ventas realizadas en POS.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <RecentPosSales sales={sortedVentasDetalle.slice(0, 5)} />
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
                <TabsContent value="proveedores" className="space-y-4">
                    <ProveedoresTab />
                </TabsContent>
            </Tabs>
        </div>
    )
}