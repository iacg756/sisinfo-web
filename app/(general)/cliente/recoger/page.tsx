"use client";

import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {usePedidoFisico} from '@/features/recoger/hooks/usePedidoFisico';
import PedidoInfoCard from '@/features/recoger/components/PedidoInfoCard';
import { DatosClienteCard } from '@/features/recoger/components/cliente/DatosClienteCard';
import { SelectorProgramacion } from '@/features/recoger/components/cliente/SelectorProgramacion';
import { PedidoConfirmacionCard } from '@/features/recoger/components/cliente/PedidoConfirmacionCard';
import { useAuth } from '@/features/auth/context/AuthContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function PedidoFisicoPage() {
  const {
    total, 
    loading, 
    submitting, 
    submitPedido, 
    checkCupon,
    requiereProgramacion,
    userData,
    isAuthenticated
  } = usePedidoFisico();
  
  const [metodoPago, setMetodoPago] = useState<'contra_entrega' | 'pago_local'>('pago_local');
  const [fechaEntrega, setFechaEntrega] = useState<string | undefined>();
  const [horaEntrega, setHoraEntrega] = useState<string | undefined>();
  const [cupon, setCupon] = useState<string>('');
  const [cuponPreview, setCuponPreview] = useState<{discount:number; newTotal:number; cupon:any} | null>(null);
  const [error, setError] = useState<string | null>(null);

  const totalNumber = useMemo(() => Number(total ?? 0), [total]);
  const totalConDescuento = useMemo(() => cuponPreview?.newTotal ?? totalNumber, [cuponPreview, totalNumber]);
  const descuento = useMemo(() => cuponPreview?.discount ?? 0, [cuponPreview]);

  useEffect(() => {
    if (fechaEntrega) {
      setHoraEntrega(undefined); // Resetear hora al cambiar fecha
    }
  }, [fechaEntrega]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isAuthenticated) {
      setError('Debe iniciar sesión para crear un pedido');
      return;
    }

    // Validaciones mejoradas
    if (requiereProgramacion) {
      if (!fechaEntrega || !horaEntrega) {
        setError('Para pedidos mayores a 500 Bs, debe seleccionar fecha y hora de entrega');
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

      await submitPedido({
        metodo_pago: metodoPago, 
        total: totalConDescuento, 
        fecha_entrega_programada: fechaHoraCompleta, 
        tipo_entrega: 'retiro_tienda', 
        cupon_codigo: cupon || undefined
      });
    } catch (err) {
      // El error ya se maneja en el hook
      console.error(err);
    }
  };

  if (!isAuthenticated) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Debe iniciar sesión para acceder a esta funcionalidad.
        </AlertDescription>
      </Alert>
    );
  }

  if (loading) return <p>Cargando datos...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Pedido para retiro en tienda</h1>
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Columna izquierda: Información del cliente y resumen */}
          <div className="lg:col-span-1 space-y-4">
            <DatosClienteCard 
              userData={userData} 
              isAuthenticated={isAuthenticated} 
            />
            
            <PedidoInfoCard
              clienteId={userData?.id || 0}
              estado="pendiente"
              subtotal={totalNumber}
              descuento={descuento}
              total={totalConDescuento}
              showDescuento={!!cuponPreview}
              tipoEntrega="retiro_tienda"
              metodoPago={metodoPago}
            />
          </div>

          {/* Columna derecha: Formulario */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
            {/* Selector de Programación */}
            {requiereProgramacion && (
              <SelectorProgramacion
                fechaEntrega={fechaEntrega}
                horaEntrega={horaEntrega}
                onFechaChange={setFechaEntrega}
                onHoraChange={setHoraEntrega}
              />
            )}

            <PedidoConfirmacionCard
              metodoPago={metodoPago}
              onMetodoPagoChange={setMetodoPago}
              cupon={cupon}
              onCuponChange={setCupon}
              cuponPreview={cuponPreview}
              onValidateCupon={async (code) => {
                if (!checkCupon) return;
                const res = await checkCupon(code);
                if (res) setCuponPreview({discount: res.discount, newTotal: res.newTotal, cupon: res.cupon});
                else setCuponPreview(null);
              }}
              error={error}
              submitting={submitting}
              requiereProgramacion={requiereProgramacion}
              fechaEntrega={fechaEntrega}
              horaEntrega={horaEntrega}
              onSubmit={handleSubmit}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
