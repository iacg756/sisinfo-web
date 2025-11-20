"use client";

import React from 'react';

interface Preview {
  discount: number;
  newTotal: number;
  cupon: any;
}

export function CuponPreview({preview}: {preview: Preview | null}) {
  if (!preview) return null;

  const {cupon, discount, newTotal} = preview;
  const isPercent = !!cupon?.es_porcentaje;
  const valor = cupon?.valor;

  return (
    <div className="p-2 border rounded-sm bg-muted/50">
      <div className="text-sm">Cupón: <span className="font-medium">{cupon?.codigo}</span></div>
      <div className="text-sm">Valor: <span className="font-semibold">{isPercent ? `${valor}%` : `Bs. ${Number(valor).toFixed(2)}`}</span></div>
      <div className="text-sm">Descuento estimado: <span className="font-semibold">Bs. {Number(discount).toFixed(2)}</span></div>
      <div className="text-sm">Total estimado: <span className="font-semibold">Bs. {Number(newTotal).toFixed(2)}</span></div>
    </div>
  );
}

export default CuponPreview;
