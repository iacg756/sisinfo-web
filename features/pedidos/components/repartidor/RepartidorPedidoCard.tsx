import { Pedido } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, User, DollarSign, Package, Clock, FileText, Navigation } from "lucide-react";
import { formatBoliviaDate } from "@/lib/utils/date";

interface RepartidorPedidoCardProps {
    pedido: Pedido;
    onClaim: (pedido: Pedido) => void;
    loading?: boolean;
}

export function RepartidorPedidoCard({ pedido, onClaim, loading }: RepartidorPedidoCardProps) {
    const isPending = pedido.estado === 'pendiente';
    const isAssignedToMe = pedido.estado === 'en_camino'; // We assume the parent filters this correctly

    return (
        <Card className="w-full hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                        <Package className="h-5 w-5 text-primary" />
                        Pedido #{pedido.id}
                    </CardTitle>
                    <Badge variant={isPending ? "secondary" : "default"} className="capitalize">
                        {pedido.estado.replace('_', ' ')}
                    </Badge>
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatBoliviaDate(pedido.creado_en, "dd/MM/yyyy HH:mm")}
                </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                    <User className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <span className="font-medium">{pedido.cliente?.nombre || 'Cliente Desconocido'}</span>
                </div>
                <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <span className="line-clamp-2">{pedido.direccion_envio || 'Sin dirección'}</span>
                </div>
                {pedido.notas && (
                    <div className="flex items-start gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                        <span className="italic text-muted-foreground">{pedido.notas}</span>
                    </div>
                )}
                <div className="flex items-center gap-2 font-semibold text-base pt-1">
                    <DollarSign className="h-4 w-4 text-green-600 shrink-0" />
                    <span>Bs. {Number(pedido.total_final).toFixed(2)}</span>
                </div>

                {pedido.latitud && pedido.longitud && (
                     <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full mt-2 gap-2 text-cyan-600 border-cyan-200 hover:bg-cyan-50 hover:text-cyan-700"
                        asChild
                    >
                        <a 
                            href={`https://www.google.com/maps/search/?api=1&query=${pedido.latitud},${pedido.longitud}`} 
                            target="_blank" 
                            rel="noreferrer"
                        >
                            <Navigation className="h-4 w-4" />
                            Ver en Mapa
                        </a>
                    </Button>
                )}
            </CardContent>
            <CardFooter>
                {isPending && (
                    <Button
                        className="w-full"
                        onClick={() => onClaim(pedido)}
                        disabled={loading}
                    >
                        {loading ? "Procesando..." : "Reclamar Pedido"}
                    </Button>
                )}
                {isAssignedToMe && (
                    <Button variant="outline" className="w-full cursor-default hover:bg-background">
                        En Camino (Asignado a ti)
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}