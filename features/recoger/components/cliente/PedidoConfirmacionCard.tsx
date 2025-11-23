"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import CuponInput from '@/features/recoger/components/CuponInput';
import CuponPreview from '@/features/recoger/components/CuponPreview';

interface PedidoConfirmacionCardProps {
  metodoPago: 'contra_entrega' | 'pago_local';
  onMetodoPagoChange: (metodo: 'contra_entrega' | 'pago_local') => void;
  cupon: string;
  onCuponChange: (cupon: string) => void;
  cuponPreview: { discount: number; newTotal: number; cupon: any } | null;
  onValidateCupon: (code: string) => Promise<void>;
  error: string | null;
  submitting: boolean;
  requiereProgramacion: boolean;
  fechaEntrega: string | undefined;
  horaEntrega: string | undefined;
  onSubmit: (e: React.FormEvent) => Promise<void>;
}

export function PedidoConfirmacionCard({
  metodoPago,
  onMetodoPagoChange,
  cupon,
  onCuponChange,
  cuponPreview,
  onValidateCupon,
  error,
  submitting,
  requiereProgramacion,
  fechaEntrega,
  horaEntrega,
  onSubmit,
}: PedidoConfirmacionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Confirmar Pedido - Retiro en tienda</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <label className="text-sm font-medium">Método de pago</label>
          <Select value={metodoPago} onValueChange={(v) => onMetodoPagoChange(v as any)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecciona método" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pago_local">Pago en local</SelectItem>
              <SelectItem value="contra_entrega">Contra entrega</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium">Cupón (opcional)</label>
          <CuponInput
            value={cupon}
            onChange={onCuponChange}
            onValidate={onValidateCupon}
          />
          <CuponPreview preview={cuponPreview} />
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="flex gap-2">
          <Button
            type="submit"
            disabled={submitting || (requiereProgramacion && (!fechaEntrega || !horaEntrega))}
            className="w-full"
            onClick={onSubmit}
          >
            {submitting ? 'Enviando...' : 'Crear Pedido'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
