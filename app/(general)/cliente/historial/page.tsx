"use client";

import React, { useState, useMemo } from "react";
import { useMisPedidos } from "@/features/pedidos/hooks/useMisPedidos";
import { PedidoCard } from "@/features/pedidos/components/cliente/PedidoCard";
import { ClientePedidoDetallesDialog } from "@/features/pedidos/components/cliente/ClientePedidoDetallesDialog";
import { Pedido, UpdatePedidoDto } from "@/types";
import { Loader2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { EditPedidoDialog } from "@/features/pedidos/components/cliente/EditPedidoDialog";
import { PedidoFilterBar } from "@/features/pedidos/components/cliente/PedidoFilterBar";
import { DateRange } from "react-day-picker";
import { isWithinInterval, startOfDay, endOfDay } from "date-fns";

export default function MisPedidosPage() {
    const { pedidos, loading, error, cancelarPedido, updatePedido } = useMisPedidos();
    const [selectedPedido, setSelectedPedido] = useState<Pedido | null>(null);
    const [isDetailsOpen, setIsDetailsOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [pedidoToCancel, setPedidoToCancel] = useState<number | null>(null);
    const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
    const [motivoCancelacion, setMotivoCancelacion] = useState("");

    // Filter States
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("todos");
    const [dateRange, setDateRange] = useState<DateRange | undefined>();

    const handleViewDetails = (pedido: Pedido) => {
        setSelectedPedido(pedido);
        setIsDetailsOpen(true);
    };

    const handleEditClick = (pedido: Pedido) => {
        setSelectedPedido(pedido);
        setIsEditDialogOpen(true);
    };

    const handleCancelClick = (id: number) => {
        setPedidoToCancel(id);
        setMotivoCancelacion("");
        setIsCancelDialogOpen(true);
    };

    const confirmCancel = async () => {
        if (pedidoToCancel) {
            await cancelarPedido(pedidoToCancel, motivoCancelacion);
            setIsCancelDialogOpen(false);
            setPedidoToCancel(null);
            setMotivoCancelacion("");
        }
    };

    const handleUpdatePedido = async (id: number, data: UpdatePedidoDto) => {
        try {
            await updatePedido(id, data);
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    };

    const handleResetFilters = () => {
        setSearch("");
        setStatus("todos");
        setDateRange(undefined);
    };

    const filteredPedidos = useMemo(() => {
        let result = [...pedidos];

        // 1. Sort by Date (Most recent first) - Default behavior
        result.sort((a, b) => new Date(b.creado_en).getTime() - new Date(a.creado_en).getTime());

        // 2. Filter by Status
        if (status !== "todos") {
            result = result.filter(p => p.estado === status);
        }

        // 3. Filter by Search (ID or Product Name)
        if (search) {
            const searchLower = search.toLowerCase();
            result = result.filter(p => {
                const matchesId = p.id.toString().includes(searchLower);
                // Check if any product in detalles matches (checking both direct name and relation name)
                const matchesProduct = p.detalles?.some(d =>
                    d.producto?.nombre.toLowerCase().includes(searchLower) ||
                    d.nombre.toLowerCase().includes(searchLower)
                );
                return matchesId || matchesProduct;
            });
        }

        // 4. Filter by Date Range
        if (dateRange?.from) {
            result = result.filter(p => {
                const pedidoDate = new Date(p.creado_en);
                const start = startOfDay(dateRange.from!);
                const end = dateRange.to ? endOfDay(dateRange.to) : endOfDay(dateRange.from!);

                return isWithinInterval(pedidoDate, { start, end });
            });
        }

        return result;
    }, [pedidos, search, status, dateRange]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] w-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">Cargando tus pedidos...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
                <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4 max-w-md">
                    <p className="font-medium">Error al cargar pedidos</p>
                    <p className="text-sm mt-1">{error}</p>
                </div>
                <Button variant="outline" onClick={() => window.location.reload()}>
                    Intentar de nuevo
                </Button>
            </div>
        );
    }

    return (
        <div className="w-full py-8 px-6 md:px-20">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Historial de Pedidos</h1>
                    <p className="text-muted-foreground mt-1">
                        Consulta y gestiona todos tus pedidos realizados.
                    </p>
                </div>
                <Link href="/cliente">
                    <Button>
                        Nueva Compra
                    </Button>
                </Link>
            </div>

            <PedidoFilterBar
                search={search}
                onSearchChange={setSearch}
                status={status}
                onStatusChange={setStatus}
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
                onReset={handleResetFilters}
            />

            {filteredPedidos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center border rounded-xl bg-muted/10 border-dashed">
                    <div className="bg-muted rounded-full p-4 mb-4">
                        <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No se encontraron pedidos</h3>
                    <p className="text-muted-foreground max-w-sm mb-6">
                        {pedidos.length === 0
                            ? "Parece que todavía no has realizado ninguna compra."
                            : "No hay pedidos que coincidan con los filtros aplicados."}
                    </p>
                    {pedidos.length === 0 ? (
                        <Link href="/cliente">
                            <Button size="lg">Ir a Comprar</Button>
                        </Link>
                    ) : (
                        <Button variant="outline" onClick={handleResetFilters}>
                            Limpiar Filtros
                        </Button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPedidos.map((pedido) => (
                        <PedidoCard
                            key={pedido.id}
                            pedido={pedido}
                            onViewDetails={handleViewDetails}
                            onCancel={handleCancelClick}
                            onEdit={handleEditClick}
                            readonlyRating={true}
                        />
                    ))}
                </div>
            )}

            <ClientePedidoDetallesDialog
                open={isDetailsOpen}
                onOpenChange={setIsDetailsOpen}
                pedido={selectedPedido}
            />

            <EditPedidoDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                pedido={selectedPedido}
                onUpdate={handleUpdatePedido}
            />

            <AlertDialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Esta acción cancelará tu pedido. Esta acción no se puede deshacer.
                        </AlertDialogDescription>
                        <div className="py-4">
                            <label htmlFor="motivo" className="text-sm font-medium mb-2 block">
                                Motivo de cancelación (opcional)
                            </label>
                            <Textarea
                                id="motivo"
                                placeholder="Cuéntanos por qué cancelas el pedido..."
                                value={motivoCancelacion}
                                onChange={(e) => setMotivoCancelacion(e.target.value)}
                            />
                        </div>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Volver</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmCancel} >
                            Sí, cancelar pedido
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
