import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { DollarSign, CreditCard, Activity, Users } from "lucide-react";
import { ResumenProveedor } from "../../hooks/useSupplierReports";

interface SupplierStatsCardsProps {
    data: ResumenProveedor[];
}

export function SupplierStatsCards({ data }: SupplierStatsCardsProps) {
    const totalOrders = data.reduce((acc, curr) => acc + parseInt(curr.totalOrdenes, 10), 0);
    const totalSpent = data.reduce((acc, curr) => acc + parseFloat(curr.totalMontoEstimado), 0);
    const totalPending = data.reduce((acc, curr) => acc + parseInt(curr.ordenesPendientes, 10), 0);
    const activeSuppliers = data.filter(d => parseInt(d.totalOrdenes, 10) > 0).length;

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Gasto Total Estimado
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">Bs. {totalSpent.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <p className="text-xs text-muted-foreground">
                        En órdenes de compra
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Total Órdenes
                    </CardTitle>
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+{totalOrders}</div>
                    <p className="text-xs text-muted-foreground">
                        {totalPending} pendientes
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Proveedores Activos</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{activeSuppliers}</div>
                    <p className="text-xs text-muted-foreground">
                        Con historial de órdenes
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Eficiencia
                    </CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {totalOrders > 0 ? ((1 - (totalPending / totalOrders)) * 100).toFixed(1) : 0}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Órdenes completadas
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
