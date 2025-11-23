"use client";

import React from 'react';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import PedidoStatus from '@/features/recoger/components/PedidoStatus';

interface Props {
  clienteId?: number;
  estado?: string;
  subtotal: number;
  descuento?: number;
  total: number;
  showDescuento?: boolean;
  tipoEntrega?: string;
  metodoPago?: string;
}

export function PedidoInfoCard({
  clienteId = 1, 
  estado, 
  subtotal,
  descuento = 0,
  total, 
  showDescuento = false,
  tipoEntrega = 'retiro_tienda', 
  metodoPago
}: Props) {
  const displayTipoEntrega = tipoEntrega === 'retiro_tienda' ? 'Retiro en tienda' : tipoEntrega;
  const displayMetodoPago = metodoPago?.replace(/_/g, ' ').charAt(0).toUpperCase() + (metodoPago?.replace(/_/g, ' ').slice(1) || '');
  const safeDescuento = Math.max(0, Math.min(descuento, subtotal));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Información del Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium">Estado</label>
          <PedidoStatus estado={estado} />
        </div>

        <div className="flex justify-between items-center">
          <label className="text-sm font-medium">Cliente ID</label>
          <span className="text-sm">{clienteId}</span>
        </div>

        <div className="flex justify-between items-center">
          <label className="text-sm font-medium">Tipo de Entrega</label>
          <span className="text-sm">{displayTipoEntrega}</span>
        </div>

        {metodoPago && (
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium">Método de Pago</label>
            <span className="text-sm">{displayMetodoPago}</span>
          </div>
        )}

        {/* Resumen de Precios */}
        <div className="border-t pt-3 space-y-2">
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
        </div>
      </CardContent>
    </Card>
  );
}

export default PedidoInfoCard;
