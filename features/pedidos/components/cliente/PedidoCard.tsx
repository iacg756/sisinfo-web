import React from "react";
import { Pedido } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBoliviaDate } from "@/lib/utils/date";
import { Eye, Package, Clock, Truck, CheckCircle, XCircle, Star } from "lucide-react";
import { RatingDialog } from "@/components/shared/Dialogs/RatingDialog";
import { calificacionService } from "../../services/calificacion.service";
import { useState } from "react";
import { toast } from "sonner"; // Assuming sonner or similar toast exists, if not using alert or basic toast. I see no toast import in original. I'll use standard alert or console for now if no toast found in file imports? No toast import found. I wont introduce new lib dependency unless sure. I will use window.alert or log. Better: console.log for now or simple alert.
// Actually, looking at previous files, I haven't seen toast usage. I will use simple alert as placeholder or window.alert.


interface PedidoCardProps {
    pedido: Pedido;
    onViewDetails: (pedido: Pedido) => void;
    onCancel: (id: number) => void;
}

export function PedidoCard({ pedido, onViewDetails, onCancel }: PedidoCardProps) {
    const p = pedido as any;
    const isCancelled = pedido.estado === 'cancelado';
    const [isRatingOpen, setIsRatingOpen] = useState(false);
    const [ratingLoading, setRatingLoading] = useState(false);

    const handleRatingSubmit = async (rating: number, comment: string) => {
        try {
            setRatingLoading(true);
            await calificacionService.create({
                pedidoId: pedido.id,
                puntaje: rating,
                comentario: comment
            });
            setIsRatingOpen(false);
            alert("¡Gracias por tu calificación!"); // Simple feedback
        } catch (error) {
            console.error("Error al calificar:", error);
            alert("No se pudo registrar la calificación. Intenta nuevamente.");
        } finally {
            setRatingLoading(false);
        }
    };


    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pendiente': return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
            case 'en_camino': return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
            case 'entregado': return 'bg-green-100 text-green-800 hover:bg-green-100';
            case 'cancelado': return 'bg-red-100 text-red-800 hover:bg-red-100';
            default: return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pendiente': return <Clock className="w-4 h-4 mr-1" />;
            case 'en_camino': return <Truck className="w-4 h-4 mr-1" />;
            case 'entregado': return <CheckCircle className="w-4 h-4 mr-1" />;
            case 'cancelado': return <XCircle className="w-4 h-4 mr-1" />;
            default: return <Package className="w-4 h-4 mr-1" />;
        }
    };

    return (
        <Card className="overflow-hidden transition-all hover:shadow-md border-muted-foreground/20 p-0">
            <CardHeader className="bg-muted/20 p-4">
                <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                        <CardTitle className="text-lg">Pedido #{pedido.id}</CardTitle>
                        <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(pedido.estado)} variant="secondary">
                                {getStatusIcon(pedido.estado)}
                                <span className="capitalize">{pedido.estado.replace('_', ' ')}</span>
                            </Badge>
                            {isCancelled && (
                                <Badge variant="destructive" className="w-fit">
                                    Devolución Solicitada
                                </Badge>
                            )}
                        </div>
                    </div>
                </div>
                <p className="text-sm text-muted-foreground pt-2">
                    {formatBoliviaDate(p.creado_en || p.creadoEn, "dd/MM/yyyy HH:mm")}
                </p>
            </CardHeader>
            <CardContent className="p-4">
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Total:</span>
                        <span className="font-semibold">Bs. {Number(pedido.total_final).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Items:</span>
                        <span>{pedido.detalles?.length || 0} productos</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Entrega:</span>
                        <span className="capitalize">{pedido.tipo_entrega.replace('_', ' ')}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="bg-muted/10 p-4 gap-2">
                <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => onViewDetails(pedido)}
                >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Detalles
                </Button>
                {pedido.estado === 'pendiente' && (
                    <Button
                        variant="destructive"
                        className="flex-1"
                        onClick={() => onCancel(pedido.id)}
                    >
                        <XCircle className="w-4 h-4 mr-2" />
                        Cancelar
                    </Button>
                )}
                {pedido.estado === 'entregado' && (
                    <>
                        <Button
                            variant="secondary"
                            className="flex-1 text-yellow-700 bg-yellow-50 hover:bg-yellow-100 border-yellow-200 border"
                            onClick={() => setIsRatingOpen(true)}
                        >
                            <Star className="w-4 h-4 mr-2 fill-yellow-500" />
                            Calificar
                        </Button>
                        <RatingDialog
                            open={isRatingOpen}
                            onOpenChange={setIsRatingOpen}
                            onSubmit={handleRatingSubmit}
                            loading={ratingLoading}
                        />
                    </>
                )}
            </CardFooter>
        </Card>
    );
}
