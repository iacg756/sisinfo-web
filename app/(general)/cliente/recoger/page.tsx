"use client";

import React from 'react';
import PedidoFisicoForm from '@/features/recoger/components/cliente/PedidoFisicoForm';

export default function PedidoFisicoPage() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Pedido para retiro en tienda</h1>
      <PedidoFisicoForm />
    </div>
  );
}
