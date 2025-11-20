"use client";

import React from 'react';
import {Card, CardContent} from '@/components/ui/card';

interface Props {
  subtotal: number;
  descuento?: number;
  total: number;
  showDescuento?: boolean;
}

export function PedidoSummary({subtotal, descuento = 0, total, showDescuento = false}: Props) {
  // Ensure descuento is never negative and doesn't exceed subtotal
  const safeDescuento = Math.max(0, Math.min(descuento, subtotal));
  
  return (
    <Card className="bg-muted/30">
      <CardContent className="pt-4 space-y-2">
        <div className="flex justify-between">
          <span className="text-sm">Subtotal</span>
          <span className="text-sm font-medium">Bs. {subtotal.toFixed(2)}</span>
        </div>

        {showDescuento && safeDescuento > 0 && (
          <div className="flex justify-between text-green-600">
            <span className="text-sm">Descuento</span>
            <span className="text-sm font-medium">-Bs. {safeDescuento.toFixed(2)}</span>
          </div>
        )}

        <div className="border-t pt-2 flex justify-between">
          <span className="font-semibold">Total</span>
          <span className="font-semibold">Bs. {total.toFixed(2)}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export default PedidoSummary;
