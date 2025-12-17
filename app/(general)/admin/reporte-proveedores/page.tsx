"use client";

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { useSupplierReports } from "@/features/orden-compra/hooks/useSupplierReports";
import { SupplierStatsCards } from "@/features/orden-compra/components/reporte-proveedores/SupplierStatsCards";
import { SupplierCharts } from "@/features/orden-compra/components/reporte-proveedores/SupplierCharts";
import { SupplierTable } from "@/features/orden-compra/components/reporte-proveedores/SupplierTable";

export default function SupplierReportsPage() {
    const { data, loading } = useSupplierReports();

    const handlePrint = () => {
        window.print();
    };

    if (loading) {
        return <div className="p-8">Cargando reporte...</div>;
    }

    return (
        <div className="space-y-4 p-8">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Reporte de Proveedores</h2>
                    <p className="text-muted-foreground">
                        Visualiza y analiza el rendimiento de tus proveedores.
                    </p>
                </div>
                <Button onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    Imprimir
                </Button>
            </div>

            <SupplierStatsCards data={data} />
            <SupplierCharts data={data} />
            <SupplierTable data={data} />
        </div>
    );
}
