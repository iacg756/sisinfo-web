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

    return (
        <Card className="overflow-hidden transition-all hover:shadow-md flex flex-col">
            <CardHeader className="pb-2 bg-muted/20">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">Venta #{venta.id}</CardTitle>
                </div>
                <div className="text-sm text-muted-foreground pt-1 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    {formatBoliviaDate(venta.creadoEn, "dd/MM/yyyy HH:mm")}
                </div>
            </CardHeader>
            <CardContent className="pt-4 flex-grow">
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground flex items-center"><User className="w-4 h-4 mr-2" />Vendedor:</span>
                        <span className="font-medium truncate">{venta.vendedor.nombre}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground flex items-center"><Hash className="w-4 h-4 mr-2" />Items:</span>
                        <span>{venta.detalles?.length || 0} productos</span>
                    </div>
                    <div className="flex justify-between text-base">
                        <span className="text-muted-foreground font-semibold">Total:</span>
                        <span className="font-bold text-lg">Bs. {Number(venta.total).toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="bg-muted/10 pt-4 gap-2">
                <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => onViewDetails(venta)}
                >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Detalles
                </Button>
                <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => onReturn(venta)}
                >
                    <ArchiveRestore className="w-4 h-4 mr-2" />
                    Gestionar Devolución
                </Button>
            </CardFooter>
        </Card>
    );
}
