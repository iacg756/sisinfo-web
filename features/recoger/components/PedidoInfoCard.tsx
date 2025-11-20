"use client";

import React from 'react';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import PedidoStatus from '@/features/recoger/components/PedidoStatus';

interface Props {
  clienteId?: number;
  estado?: string;
  total: number;
  tipoEntrega?: string;
  metodoPago?: string;
}

export function PedidoInfoCard({clienteId = 1, estado, total, tipoEntrega = 'retiro_tienda', metodoPago}: Props) {
  const displayTipoEntrega = tipoEntrega === 'retiro_tienda' ? 'Retiro en tienda' : tipoEntrega;
  const displayMetodoPago = metodoPago?.replace(/_/g, ' ').charAt(0).toUpperCase() + (metodoPago?.replace(/_/g, ' ').slice(1) || '');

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
          <label className="text-sm font-medium">Total</label>
          <span className="text-lg font-semibold">Bs. {total.toFixed(2)}</span>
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
      </CardContent>
    </Card>
  );
}

export default PedidoInfoCard;
