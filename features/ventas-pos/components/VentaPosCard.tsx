"use client";

import React from "react";
import { Venta_POS } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBoliviaDate } from "@/lib/utils/date";
import { Eye, ArchiveRestore, User, Calendar, Hash, Receipt } from "lucide-react";

interface VentaPosCardProps {
    venta: Venta_POS;
    onViewDetails: (venta: Venta_POS) => void;
    onReturn: (venta: Venta_POS) => void;
}

export function VentaPosCard({ venta, onViewDetails, onReturn }: VentaPosCardProps) {
    const isCancelled = venta.estado === 'cancelado';

    return (
        <Card className="overflow-hidden transition-all hover:shadow-md flex flex-col h-full border-muted-foreground/20 p-0">
            <CardHeader className="bg-muted/20 p-4">
                <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                        <CardTitle className="text-lg">Venta #{venta.id}</CardTitle>
                        <div className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-background w-fit">
                                <Receipt className="w-3.5 h-3.5 mr-1" />
                                POS
                            </Badge>
                            {isCancelled && (
                                <Badge variant="destructive" className="w-fit">
                                    Devolución Solicitada
                                </Badge>
                            )}
                        </div>
                    </div>
                </div>
                <div className="text-sm text-muted-foreground flex items-center pt-2">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    {formatBoliviaDate(venta.creadoEn, "dd/MM/yyyy HH:mm")}
                </div>
            </CardHeader>
            <CardContent className="p-4 flex-grow">
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center min-w-0">
                            <User className="w-4 h-4 mr-2 flex-shrink-0" />
                            Vendedor:
                        </span>
                        <span className="font-medium truncate ml-2">{venta.vendedor.nombre}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center">
                            <Hash className="w-4 h-4 mr-2" />
                            Items:
                        </span>
                        <span>{venta.detalles?.length || 0} productos</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t mt-2">
                        <span className="text-muted-foreground font-semibold">Total:</span>
                        <span className="font-bold text-lg">Bs. {Number(venta.total).toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="bg-muted/10 p-4 gap-2">
                <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => onViewDetails(venta)}
                >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Detalles
                </Button>
                {!isCancelled && (
                    <Button
                        variant="destructive"
                        className="flex-1"
                        onClick={() => onReturn(venta)}
                    >
                        <ArchiveRestore className="w-4 h-4 mr-2" />
                        Devolución
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
