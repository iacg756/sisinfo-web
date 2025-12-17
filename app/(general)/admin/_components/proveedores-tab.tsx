"use client";

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { useSupplierReports } from "@/features/orden-compra/hooks/useSupplierReports";
import { SupplierStatsCards } from "@/features/orden-compra/components/reporte-proveedores/SupplierStatsCards";
import { SupplierCharts } from "@/features/orden-compra/components/reporte-proveedores/SupplierCharts";
import { SupplierTable } from "@/features/orden-compra/components/reporte-proveedores/SupplierTable";

export function ProveedoresTab() {
    const { data, loading } = useSupplierReports();

    if (loading) {
        return <div className="p-8">Cargando reporte...</div>;
    }

    return (
        <div className="space-y-4">
            <SupplierStatsCards data={data} />
            <SupplierCharts data={data} />
            <SupplierTable data={data} />
        </div>
    );
}
