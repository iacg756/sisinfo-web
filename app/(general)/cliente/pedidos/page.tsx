"use client";

import React, { useState } from "react";
import { useMisPedidos } from "@/features/pedidos/hooks/useMisPedidos";
import { PedidoCard } from "@/features/pedidos/components/cliente/PedidoCard";
import { ClientePedidoDetallesDialog } from "@/features/pedidos/components/cliente/ClientePedidoDetallesDialog";
import { Pedido, UpdatePedidoDto } from "@/types";
import { Loader2, ShoppingBag, AlertCircle } from "lucide-react";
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

export default function MisPedidosPage() {
    const { pedidos, loading, error, cancelarPedido, updatePedido } = useMisPedidos();
    const [selectedPedido, setSelectedPedido] = useState<Pedido | null>(null);
    const [isDetailsOpen, setIsDetailsOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [pedidoToCancel, setPedidoToCancel] = useState<number | null>(null);
    const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
    const [motivoCancelacion, setMotivoCancelacion] = useState("");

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
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Pedidos Activos</h1>
                    <p className="text-muted-foreground mt-1">
                        Seguimiento de tus pedidos en curso
                    </p>
                </div>
                <Link href="/cliente">
                    <Button>
                        Nueva Compra
                    </Button>
                </Link>
            </div>

            {pedidos.filter(p => ['pendiente', 'en_camino'].includes(p.estado)).length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center border rounded-xl bg-muted/10 border-dashed">
                    <div className="bg-muted rounded-full p-4 mb-4">
                        <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No tienes pedidos activos</h3>
                    <p className="text-muted-foreground max-w-sm mb-6">
                        No tienes pedidos pendientes o en camino en este momento.
                    </p>
                    <Link href="/cliente">
                        <Button size="lg">
                            Ir a Comprar
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pedidos.filter(p => ['pendiente', 'en_camino'].includes(p.estado)).map((pedido) => (
                        <PedidoCard
                            key={pedido.id}
                            pedido={pedido}
                            onViewDetails={handleViewDetails}
                            onCancel={handleCancelClick}
                            onEdit={handleEditClick}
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
