"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { usePedidoFisico } from '@/features/recoger/hooks/usePedidoFisico';
import { DatosClienteCard } from '@/features/recoger/components/cliente/DatosClienteCard';
import { SelectorProgramacion } from '@/features/recoger/components/cliente/SelectorProgramacion';
import { OrderSummary } from '@/features/pedidos/components/OrderSummary';
import { CuponInput } from '@/features/recoger/components/CuponInput';
import { CuponPreview } from '@/features/recoger/components/CuponPreview';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

import { Cupon_Descuento } from '@/types/cupon_descuento.type';
import { CreatePedidoDto } from '@/types';

export default function PedidoFisicoPage() {
  const {
    total,
    loading,
    submitting,
    submitPedido,
    checkCupon,
    requiereProgramacion,
    userData,
    isAuthenticated,
    cartItems,
    cartLoading
  } = usePedidoFisico();

  const [fechaEntrega, setFechaEntrega] = useState<string | undefined>();
  const [horaEntrega, setHoraEntrega] = useState<string | undefined>();
  const [cupon, setCupon] = useState<string>('');
  const [cuponPreview, setCuponPreview] = useState<{ discount: number; newTotal: number; cupon: Cupon_Descuento } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const totalNumber = useMemo(() => Number(total ?? 0), [total]);
  const totalConDescuento = useMemo(() => cuponPreview?.newTotal ?? totalNumber, [cuponPreview, totalNumber]);

  useEffect(() => {
    if (fechaEntrega) {
      setHoraEntrega(undefined); // Resetear hora al cambiar fecha
    }
  }, [fechaEntrega]);

  const handleSubmit = async (payload?: Partial<CreatePedidoDto>) => {
    setError(null);

    if (!isAuthenticated) {
      setError('Debe iniciar sesión para crear un pedido');
      return;
    }

    // Validaciones mejoradas
    if (requiereProgramacion) {
      if (!fechaEntrega || !horaEntrega) {
        setError('Para pedidos mayores a 500 Bs, debe seleccionar fecha y hora de entrega');
        toast({
          title: "Error de validación",
          description: "Para pedidos mayores a 500 Bs, debe seleccionar fecha y hora de entrega",
          variant: "destructive"
        });
        return;
      }

      const fechaHoraCompleta = `${fechaEntrega}T${horaEntrega}`;
      const fechaSeleccionada = new Date(fechaHoraCompleta);
      const fechaMaxima = new Date();
      fechaMaxima.setDate(fechaMaxima.getDate() + 7);

      if (fechaSeleccionada > fechaMaxima) {
        setError('La fecha de entrega no puede superar los 7 días desde hoy');
        return;
      }
    }

    try {
      const fechaHoraCompleta = fechaEntrega && horaEntrega
        ? `${fechaEntrega}T${horaEntrega}`
        : undefined;

      // If payload is provided (from OrderSummary button), use it.
      // Otherwise construct it (though OrderSummary is the main trigger now).
      // Actually, OrderSummary calls onPlaceOrder which calls handleSubmit.
      // We should update handleSubmit to accept the payload.

      const finalPayload = payload || {
        metodo_pago: 'pago_local',
        codigo_cupon: cuponPreview?.cupon?.codigo
      };

      // Add programmed delivery date if required and available
      if (fechaHoraCompleta) {
        finalPayload.fecha_entrega_programada = fechaHoraCompleta;
      }
      finalPayload.tipo_entrega = 'retiro_tienda'; // Ensure this is always set for this page

      await submitPedido(finalPayload as Omit<CreatePedidoDto, 'cliente_id'>);
    } catch (err) {
      // El error ya se maneja en el hook
      console.error(err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto p-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Debe iniciar sesión para acceder a esta funcionalidad.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (loading || cartLoading) return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-2xl font-semibold mb-6">Pedido para Retiro en Tienda</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Columna Izquierda: Datos y Programación (8 columnas) */}
        <div className="lg:col-span-8 space-y-6">
          <DatosClienteCard
            userData={userData}
            isAuthenticated={isAuthenticated}
          />

          {requiereProgramacion && (
            <div className="bg-card rounded-xl border shadow-sm p-6">
              <h3 className="font-semibold text-lg mb-4">Programación de Entrega</h3>
              <Alert className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Debido a que su pedido supera los 500 Bs, es necesario programar la fecha y hora de retiro.
                </AlertDescription>
              </Alert>
              <SelectorProgramacion
                fechaEntrega={fechaEntrega}
                horaEntrega={horaEntrega}
                onFechaChange={setFechaEntrega}
                onHoraChange={setHoraEntrega}
              />
              {error && (
                <p className="text-sm text-red-500 mt-2">{error}</p>
              )}
            </div>
          )}
        </div>

        {/* Columna Derecha: Resumen (4 columnas) */}
        <div className="lg:col-span-4">
          <div className="sticky top-8">
            <OrderSummary
              items={cartItems}
              subtotal={totalNumber}
              deliveryFee={0} // Retiro en tienda no tiene costo de envío
              total={totalConDescuento}
              onPlaceOrder={() => {
                handleSubmit({
                  metodo_pago: 'pago_local',
                  fecha_entrega_programada: undefined, // Se maneja en el hook si es necesario
                  codigo_cupon: cuponPreview?.cupon?.codigo
                });
              }}
            />

            <div className="mt-4 space-y-4">
              <CuponInput
                value={cupon}
                onChange={setCupon}
                onValidate={async (code) => {
                  if (!checkCupon) return;
                  const res = await checkCupon(code);
                  if (res) setCuponPreview({ discount: res.discount, newTotal: res.newTotal, cupon: res.cupon });
                  else setCuponPreview(null);
                }}
              />
              <CuponPreview preview={cuponPreview} />
            </div>

            {submitting && (
              <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px] flex items-center justify-center rounded-xl z-10">
                <div className="bg-background shadow-lg rounded-full p-4 flex items-center gap-3 border">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  <span className="font-medium">Procesando...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
