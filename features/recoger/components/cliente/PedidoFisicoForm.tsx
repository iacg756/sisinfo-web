"use client";

import React, {useMemo, useState} from 'react';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import {Button} from '@/components/ui/button';
import {usePedidoFisico} from '@/features/recoger/hooks/usePedidoFisico';
import CuponInput from '@/features/recoger/components/CuponInput';
import CuponPreview from '@/features/recoger/components/CuponPreview';
import PedidoInfoCard from '@/features/recoger/components/PedidoInfoCard';
import PedidoSummary from '@/features/recoger/components/PedidoSummary';
import { DatosClienteCard } from '@/features/recoger/components/cliente/DatosClienteCard';
import { SelectorProgramacion } from '@/features/recoger/components/cliente/SelectorProgramacion';
import { useAuth } from '@/features/auth/context/AuthContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export function PedidoFisicoForm() {
  const {
    total, 
    loading, 
    submitting, 
    submitPedido, 
    existingPedido, 
    checkCupon,
    requiereProgramacion,
    horariosDisponibles,
    cargarHorariosDisponibles,
    userData,
    isAuthenticated
  } = usePedidoFisico();
  
  const [metodoPago, setMetodoPago] = useState<'contra_entrega' | 'pago_local'>('pago_local');
  const [fechaEntrega, setFechaEntrega] = useState<string | undefined>();
  const [horaEntrega, setHoraEntrega] = useState<string | undefined>();
  const [cupon, setCupon] = useState<string>('');
  const [cuponPreview, setCuponPreview] = useState<{discount:number; newTotal:number; cupon:any} | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cargandoHorarios, setCargandoHorarios] = useState(false);

  const totalNumber = useMemo(() => Number(total ?? 0), [total]);
  const totalConDescuento = useMemo(() => cuponPreview?.newTotal ?? totalNumber, [cuponPreview, totalNumber]);
  const descuento = useMemo(() => cuponPreview?.discount ?? 0, [cuponPreview]);

  const handleCargarHorarios = async (fecha: string) => {
    setCargandoHorarios(true);
    await cargarHorariosDisponibles(fecha);
    setCargandoHorarios(false);
  };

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

  if (existingPedido) {
    return (
      <PedidoInfoCard
        clienteId={userData?.id || 0}
        clienteNombre={userData?.nombre || 'Usuario'}
        estado={existingPedido.estado}
        total={existingPedido.total}
        tipoEntrega={existingPedido.tipoEntrega}
        metodoPago={existingPedido.metodoPago}
        fechaProgramada={existingPedido.fecha_entrega_programada}
      />
    );
  }

  return (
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
            clienteNombre={userData?.nombre || 'Usuario'}
            estado="pendiente"
            total={totalNumber}
            tipoEntrega="retiro_tienda"
            metodoPago={metodoPago}
            requiereProgramacion={requiereProgramacion}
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
              onHorariosSolicitados={handleCargarHorarios}
              horariosDisponibles={horariosDisponibles.find(h => h.fecha === fechaEntrega)?.horarios || []}
              cargandoHorarios={cargandoHorarios}
            />
          )}

          <Card>
            <CardHeader>
              <CardTitle>Confirmar Pedido - Retiro en tienda</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-sm font-medium">Método de pago</label>
                <Select value={metodoPago} onValueChange={(v) => setMetodoPago(v as any)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecciona método" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pago_local">Pago en local</SelectItem>
                    <SelectItem value="contra_entrega">Contra entrega</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Mensaje informativo sobre programación */}
              {requiereProgramacion && !fechaEntrega && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-md">
                  <p className="text-sm text-amber-800">
                    ⚠️ Para completar tu pedido de <strong>{totalNumber.toFixed(2)} Bs</strong>, 
                    debes programar fecha y hora de retiro arriba.
                  </p>
                </div>
              )}

              <div>
                <label className="text-sm font-medium">Cupón (opcional)</label>
                <CuponInput value={cupon} onChange={setCupon} onValidate={async (code) => {
                  if (!checkCupon) return;
                  const res = await checkCupon(code);
                  if (res) setCuponPreview({discount: res.discount, newTotal: res.newTotal, cupon: res.cupon});
                  else setCuponPreview(null);
                }} />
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
                >
                  {submitting ? 'Enviando...' : 'Crear Pedido'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <PedidoSummary
            subtotal={totalNumber}
            descuento={descuento}
            total={totalConDescuento}
            showDescuento={!!cuponPreview}
          />
        </form>
      </div>
    </div>
  );
}

export default PedidoFisicoForm;