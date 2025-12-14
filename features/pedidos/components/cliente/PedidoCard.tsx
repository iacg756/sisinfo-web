import { CheckCircle, Clock, Eye, Package, Pencil, Star, Truck, XCircle } from "lucide-react";
import React, { useState } from "react";
import { Pedido } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBoliviaDate } from "@/lib/utils/date";
import { RatingDialog } from "@/components/shared/Dialogs/RatingDialog";
import { useCalificaciones } from "../../hooks/useCalificaciones";
import { useToast } from "@/hooks/use-toast";


interface PedidoCardProps {
    pedido: Pedido;
    onViewDetails: (pedido: Pedido) => void;
    onCancel: (id: number) => void;
    onEdit?: (pedido: Pedido) => void;
    readonlyRating?: boolean;
}

export function PedidoCard({ pedido, onViewDetails, onCancel, onEdit, readonlyRating }: PedidoCardProps) {
    // Removed unnecessary cast
    const isCancelled = pedido.estado === 'cancelado';
    const [isRatingOpen, setIsRatingOpen] = useState(false);
    const { createCalificacion, loading: ratingLoading } = useCalificaciones();
    const { toast } = useToast();

    const handleRatingSubmit = async (rating: number, comment: string) => {
        try {
            await createCalificacion({
                pedido_id: pedido.id,
                puntaje: rating,
                comentario: comment
            });
            setIsRatingOpen(false);
            toast({
                title: "¡Gracias por tu calificación!",
                description: "Tu opinión es muy importante para nosotros.",
            });
        } catch (error) {
            console.error("Error al calificar:", error);
            toast({
                title: "Error",
                description: "No se pudo registrar la calificación. Intenta nuevamente.",
                variant: "destructive",
            });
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
                    {formatBoliviaDate(pedido.creado_en, "dd/MM/yyyy HH:mm")}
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
            <CardFooter className="bg-muted/10 p-4 gap-2 flex-wrap">
                <Button
                    variant="outline"
                    className="flex-1 min-w-[100px]"
                    onClick={() => onViewDetails(pedido)}
                >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver
                </Button>
                {pedido.estado === 'pendiente' && onEdit && (
                    <Button
                        variant="outline"
                        className="flex-1 min-w-[100px]"
                        onClick={() => onEdit(pedido)}
                    >
                        <Pencil className="w-4 h-4 mr-2" />
                        Editar
                    </Button>
                )}
                {pedido.estado === 'pendiente' && (
                    <Button
                        variant="destructive"
                        className="flex-1 min-w-[100px]"
                        onClick={() => onCancel(pedido.id)}
                    >
                        <XCircle className="w-4 h-4 mr-2" />
                        Cancelar
                    </Button>
                )}
                {pedido.estado === 'entregado' && (
                    pedido.calificacion ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-2 bg-yellow-50/50 dark:bg-yellow-900/10 rounded border border-yellow-200/50 dark:border-yellow-800/50">
                            <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        className={`w-3 h-3 ${star <= pedido.calificacion!.puntaje ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground/30"}`}
                                    />
                                ))}
                            </div>
                            {pedido.calificacion.comentario && (
                                <span className="text-xs text-muted-foreground mt-1 line-clamp-1 italic">"{pedido.calificacion.comentario}"</span>
                            )}
                        </div>
                    ) : (
                        !readonlyRating && (
                            <>
                                <Button
                                    variant="outline"
                                    className="flex-1 border-yellow-500/50 text-yellow-600 hover:bg-yellow-50 hover:text-yellow-700 dark:text-yellow-400 dark:border-yellow-400/50 dark:hover:bg-yellow-950/50"
                                    onClick={() => setIsRatingOpen(true)}
                                >
                                    <Star className="w-4 h-4 mr-2 fill-yellow-500 text-yellow-500" />
                                    Calificar
                                </Button>
                                <RatingDialog
                                    open={isRatingOpen}
                                    onOpenChange={setIsRatingOpen}
                                    onSubmit={handleRatingSubmit}
                                    loading={ratingLoading}
                                />
                            </>
                        )
                    )
                )}
            </CardFooter>
        </Card>
    );
}