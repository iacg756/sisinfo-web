
"use client";

import React, { useState } from "react";
import { Pedido } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { User, Phone, MapPin, DollarSign, Calendar, FileText, TimerIcon, MapPinIcon } from "lucide-react";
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
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')} `;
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
        <div className="h-full w-full grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
            {/* Columna del Mapa */}
            <div className="lg:col-span-1 h-[500px] lg:h-auto min-h-[400px] rounded-xl overflow-hidden border shadow-sm">
                {pedido.latitud && pedido.longitud ? (
                    <DisplayOnlyLocationMap customerLocation={{ lat: Number(pedido.latitud), lng: Number(pedido.longitud) }} />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full bg-muted/30">
                        <MapPinIcon className="h-12 w-12 text-muted-foreground/50 mb-2" />
                        <p className="text-muted-foreground font-medium">Ubicación no disponible</p>
                    </div>
                )}
            </div>

            {/* Columna de Detalles */}
            <div className="lg:col-span-1 flex flex-col h-full overflow-hidden">
                <Card className="flex flex-col h-full shadow-md border-muted">
                    <CardHeader className="pb-4 border-b bg-muted/10">
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-xl">Pedido #{pedido.id}</CardTitle>
                            <Badge variant={pedido.metodo_pago === 'contra_entrega' ? 'default' : 'secondary'} className="capitalize">
                                {pedido.metodo_pago.replace("_", " ")}
                            </Badge>
                        </div>
                    </CardHeader>

                    <CardContent className="flex-1 overflow-hidden p-0">
                        <ScrollArea className="h-full">
                            <div className="p-6 space-y-6">
                                {/* Detalles del Cliente */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-primary font-semibold">
                                        <User className="h-5 w-5" />
                                        <h3>Información del Cliente</h3>
                                    </div>
                                    <div className="grid gap-3 pl-2 border-l-2 border-primary/20 ml-2">
                                        <div className="flex items-center gap-3">
                                            <span className="font-medium">{pedido.cliente?.nombre || 'Cliente sin nombre'}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <Phone className="h-4 w-4" />
                                            <span>{pedido.cliente?.telefono || 'Sin teléfono'}</span>
                                        </div>
                                        <div className="flex items-start gap-3 text-sm">
                                            <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                                            <span>{pedido.direccion_envio}</span>
                                        </div>
                                        {pedido.notas && (
                                            <div className="flex items-start gap-3 text-sm bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-md mt-1">
                                                <FileText className="h-4 w-4 mt-0.5 text-yellow-600 dark:text-yellow-400 shrink-0" />
                                                <span className="italic text-foreground">{pedido.notas}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <Separator />

                                {/* Detalles de Productos */}
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-primary font-semibold">
                                        <DollarSign className="h-5 w-5" />
                                        <h3>Productos</h3>
                                    </div>
                                    <div className="space-y-2">
                                        {pedido.detalles.map((detalle, index) => (
                                            <div key={index} className="flex justify-between items-start text-sm p-3 bg-muted/30 rounded-lg">
                                                <div className="flex gap-3">
                                                    <span className="font-bold min-w-[2rem] text-center bg-background border rounded px-1">x{detalle.cantidad}</span>
                                                    <span className="font-medium">{detalle.nombre || detalle.producto?.nombre}</span>
                                                </div>
                                                <span className="font-mono font-medium">
                                                    Bs. {(Number(detalle.precio_unitario_congelado) * detalle.cantidad).toFixed(2)}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <Separator />

                                {/* Resumen de Cobro */}
                                <div className="space-y-2 bg-muted/20 p-2 rounded-lg">
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Subtotal</span>
                                            <span>Bs. {Number(pedido.total_original).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Envío</span>
                                            <span>Bs. {Number(pedido.costo_envio).toFixed(2)}</span>
                                        </div>
                                        {Number(pedido.total_original) - Number(pedido.total_con_descuento) > 0 && (
                                            <div className="flex justify-between text-green-600 font-medium">
                                                <span>Descuento</span>
                                                <span>- Bs. {(Number(pedido.total_original) - Number(pedido.total_con_descuento)).toFixed(2)}</span>
                                            </div>
                                        )}
                                    </div>
                                    <Separator className="bg-border/50" />
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-lg font-bold">Total a Cobrar</span>
                                        <span className="text-2xl font-bold text-primary">Bs. {Number(pedido.total_final).toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </ScrollArea>
                    </CardContent>

                    {/* Footer con Acciones */}
                    <div className="p-4 border-t bg-background">
                        {arrivalState === 'idle' && (
                            <div className="grid grid-cols-2 gap-3">
                                <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10" onClick={() => setIsCancelDialogOpen(true)} disabled={loading}>
                                    Cancelar
                                </Button>
                                <Button size="lg" className="font-semibold" onClick={() => onArrival(pedido.id)} disabled={loading}>
                                    <MapPin className="mr-2 h-4 w-4" /> Llegué al destino
                                </Button>
                            </div>
                        )}

                        {arrivalState === 'arrived' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full animate-pulse">
                                            <TimerIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider">Tiempo Restante</p>
                                            <p className="font-mono text-2xl font-bold text-blue-700 dark:text-blue-300">{formatTime(countdown)}</p>
                                        </div>
                                    </div>
                                    <div className="text-right text-xs text-muted-foreground max-w-[120px]">
                                        Espera al cliente para entregar
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10" onClick={() => setIsCancelDialogOpen(true)} disabled={loading}>
                                        Cancelar
                                    </Button>
                                    <Button size="lg" variant="default" className="bg-green-600 hover:bg-green-700" onClick={() => onMarcarEntregado(pedido.id)} disabled={loading}>
                                        Confirmar Entrega
                                    </Button>
                                </div>
                            </div>
                        )}

                        {arrivalState === 'expired' && (
                            <div className="space-y-3">
                                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-center">
                                    <p className="text-destructive font-medium">El tiempo de espera ha terminado</p>
                                </div>
                                <Button variant="destructive" size="lg" className="w-full" onClick={handleAutoCancel} disabled={loading}>
                                    Cancelar Pedido (No entregado)
                                </Button>
                            </div>
                        )}
                    </div>
                </Card>
            </div>

            {/* Dialogo de Cancelación */}
            <AlertDialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Cancelar Pedido #{pedido.id}</AlertDialogTitle>
                        <AlertDialogDescription>
                            ¿Estás seguro de que quieres cancelar este pedido? Esta acción no se puede deshacer y afectará tu historial.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="py-4">
                        <Label htmlFor="motivo-cancelacion" className="mb-2 block">Motivo de cancelación</Label>
                        <Textarea
                            id="motivo-cancelacion"
                            value={motivoCancelacion}
                            onChange={(e) => setMotivoCancelacion(e.target.value)}
                            placeholder="Describe por qué no se pudo entregar el pedido..."
                            className="min-h-[100px]"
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
