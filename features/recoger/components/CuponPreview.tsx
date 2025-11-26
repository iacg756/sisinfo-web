"use client";

import React from 'react';

interface Preview {
  discount: number;
  newTotal: number;
  cupon: any;
}

export function CuponPreview({ preview }: { preview: Preview | null }) {
  if (!preview) return null;

  const { cupon, discount, newTotal } = preview;
  const isPercent = !!cupon?.es_porcentaje;
  const valor = cupon?.valor;

  return (
    <div className="p-3 border rounded-md">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium">Cupón aplicado:</span>
        <span className="font-bold px-2 py-0.5 rounded text-xs text-green-600">{cupon?.codigo}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span>Descuento:</span>
        <span className="font-semibold text-green-600">{isPercent ? `${valor}%` : `Bs. ${Number(valor).toFixed(2)}`}</span>
      </div>
      <div className="flex justify-between text-sm mt-1 pt-1 border-t">
        <span>Total con descuento:</span>
        <span className="font-bold text-green-600">Bs. {Number(newTotal).toFixed(2)}</span>
      </div>
    </div>
  );
}

export default CuponPreview;
