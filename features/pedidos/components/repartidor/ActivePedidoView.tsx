"use client";

import React, { useState } from "react";
import { Pedido } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { User, Phone, MapPin, DollarSign, Calendar, FileText, TimerIcon } from "lucide-react";
import { DisplayOnlyLocationMap } from "./DisplayOnlyLocationMap";
import { formatBoliviaDate } from "@/lib/utils/date";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrivalState } from "../../hooks/useRepartidorPedidos";

interface ActivePedidoViewProps {
    pedido: Pedido;
    onMarcarEntregado: (pedidoId: number) => void;
    onCancelar: (pedidoId: number, motivo: string) => void;
    onArrival: (pedidoId: number) => void;
    loading: boolean;
    arrivalState: ArrivalState;
    countdown: number;
}

const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
};


export function ActivePedidoView({ pedido, onMarcarEntregado, onCancelar, loading, arrivalState, countdown, onArrival }: ActivePedidoViewProps) {
    const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
    const [motivoCancelacion, setMotivoCancelacion] = useState("");

    const handleConfirmCancel = () => {
        onCancelar(pedido.id, motivoCancelacion || "El repartidor canceló la entrega.");
        setIsCancelDialogOpen(false);
    };

    const handleAutoCancel = () => {
        onCancelar(pedido.id, "El tiempo de espera para la entrega ha expirado.");
    }

    return (
        <div className="h-full w-full grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
            {/* Columna del Mapa */}
            <div className="lg:col-span-1 h-[calc(100vh-120px)]">
                {pedido.latitud && pedido.longitud ? (
                    <DisplayOnlyLocationMap customerLocation={{ lat: Number(pedido.latitud), lng: Number(pedido.longitud) }} />
                ) : (
                    <div className="flex items-center justify-center h-full bg-muted rounded-lg">
                        <p className="text-muted-foreground">La ubicación no está disponible.</p>
                    </div>
                )}
            </div>

            {/* Columna de Detalles */}
            <div className="lg:col-span-1 flex flex-col gap-4">
                <Card className="flex flex-col !gap-2 !py-2">
                    <CardHeader className="!pb-2 !px-4">
                        <CardTitle>Detalles del Pedido #{pedido.id}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-hidden space-y-4 !pt-2 !px-4">
                        <ScrollArea className="h-full pr-4">
                            {/* Detalles del Cliente */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Cliente</h3>
                                <div className="flex items-start gap-3 text-sm">
                                    <User className="h-4 w-4 mt-1 text-muted-foreground" />
                                    <span>{pedido.cliente?.nombre || 'N/A'}</span>
                                </div>
                                <div className="flex items-start gap-3 text-sm">
                                    <Phone className="h-4 w-4 mt-1 text-muted-foreground" />
                                    <span>{pedido.cliente?.telefono || 'N/A'}</span>
                                </div>
                                <div className="flex items-start gap-3 text-sm">
                                    <span className="font-semibold">{pedido.direccion}</span>
                                </div>
                                {pedido.notas && (
                                    <div className="flex items-start gap-3 text-sm">
                                        <FileText className="h-4 w-4 mt-1 text-muted-foreground" />
                                        <span className="italic">{pedido.notas}</span>
                                    </div>
                                )}
                            </div>

                            <Separator className="my-4" />

                            {/* Detalles de Productos */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Productos</h3>
                                {pedido.detalles.map((detalle, index) => (
                                    <div key={index} className="flex justify-between text-sm">
                                        <span>x{detalle.cantidad} {detalle.nombre || detalle.producto?.nombre}</span>
                                        <span className="font-mono">Bs. {(Number(detalle.precioUnitarioCongelado) * detalle.cantidad).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <Separator className="my-4" />

                            <div className="space-y-3">
                                <h3 className="font-semibold">Resumen de Cobro</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Subtotal Productos</span>
                                        <span>Bs. {Number(pedido.total_original).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Costo de Envío</span>
                                        <span>Bs. {Number(pedido.costo_envio_calculado).toFixed(2)}</span>
                                    </div>
                                    {Number(pedido.total_original) - Number(pedido.total_con_descuento) > 0 && (
                                        <div className="flex justify-between text-destructive">
                                            <span className="text-muted-foreground">Descuento</span>
                                            <span>- Bs. {(Number(pedido.total_original) - Number(pedido.total_con_descuento)).toFixed(2)}</span>
                                        </div>
                                    )}
                                </div>
                                <Separator className="my-2" />
                                <div className="flex justify-between items-baseline text-xl font-bold">
                                    <span>Total a Cobrar</span>
                                    <span className="text-green-600">Bs. {Number(pedido.total_final).toFixed(2)}</span>
                                </div>
                                <div className="text-right">
                                    <Badge>{pedido.metodo_pago.replace("_", " ")}</Badge>
                                </div>
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>

                {/* Botones de Acción */}
                {arrivalState === 'idle' && (
                    <div className="grid grid-cols-2 gap-2">
                        <Button variant="destructive" onClick={() => setIsCancelDialogOpen(true)} disabled={loading}>
                            Cancelar Pedido
                        </Button>
                        <Button variant="default" onClick={() => onArrival(pedido.id)} disabled={loading}>
                            Llegué
                        </Button>
                    </div>
                )}

                {arrivalState === 'arrived' && (
                    <div className="space-y-2">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg text-center">
                            <div className="flex items-center justify-center gap-2 font-mono text-xl font-semibold text-blue-700 dark:text-blue-300">
                                <TimerIcon className="h-5 w-5"/>
                                <span>{formatTime(countdown)}</span>
                            </div>
                            <p className="text-xs text-blue-600 dark:text-blue-400">Tiempo restante para entregar</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <Button variant="destructive" onClick={() => setIsCancelDialogOpen(true)} disabled={loading}>
                                Cancelar Pedido
                            </Button>
                            <Button variant="default" onClick={() => onMarcarEntregado(pedido.id)} disabled={loading}>
                                Entregado
                            </Button>
                        </div>
                    </div>
                )}
                
                {arrivalState === 'expired' && (
                    <Button variant="destructive" className="w-full h-12 text-lg" onClick={handleAutoCancel} disabled={loading}>
                        Cancelar por Tiempo Expirado
                    </Button>
                )}
            </div>

            {/* Dialogo de Cancelación */}
            <AlertDialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Cancelar Pedido #{pedido.id}</AlertDialogTitle>
                        <AlertDialogDescription>
                            ¿Estás seguro de que quieres cancelar este pedido? Esta acción no se puede deshacer.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="py-2">
                        <Label htmlFor="motivo-cancelacion">Motivo (opcional)</Label>
                        <Textarea 
                            id="motivo-cancelacion"
                            value={motivoCancelacion}
                            onChange={(e) => setMotivoCancelacion(e.target.value)}
                            placeholder="Ej: No encontré la dirección, el cliente no responde..."
                            className="mt-2"
                        />
                    </div>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Volver</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmCancel} className="bg-destructive hover:bg-destructive/90">
                            Confirmar Cancelación
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}