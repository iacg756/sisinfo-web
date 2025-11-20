"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Clock } from 'lucide-react';

interface SelectorProgramacionProps {
  fechaEntrega: string | undefined;
  horaEntrega: string | undefined;
  onFechaChange: (fecha: string) => void;
  onHoraChange: (hora: string) => void;
  onHorariosSolicitados: (fecha: string) => void;
  horariosDisponibles: string[];
  cargandoHorarios?: boolean;
}

export function SelectorProgramacion({
  fechaEntrega,
  horaEntrega,
  onFechaChange,
  onHoraChange,
  onHorariosSolicitados,
  horariosDisponibles,
  cargandoHorarios = false
}: SelectorProgramacionProps) {
  const fechaMinima = new Date().toISOString().split('T')[0];
  const fechaMaxima = new Date();
  fechaMaxima.setDate(fechaMaxima.getDate() + 7);
  const fechaMaximaStr = fechaMaxima.toISOString().split('T')[0];

  const handleFechaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fecha = e.target.value;
    onFechaChange(fecha);
    
    if (fecha) {
      onHorariosSolicitados(fecha);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          Programación de Entrega
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Selector de Fecha */}
          <div className="space-y-2">
            <Label htmlFor="fecha-entrega" className="text-sm font-medium">
              Fecha de entrega *
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="fecha-entrega"
                type="date"
                value={fechaEntrega || ''}
                onChange={handleFechaChange}
                min={fechaMinima}
                max={fechaMaximaStr}
                required
                className="pl-10"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Selecciona una fecha dentro de los próximos 7 días
            </p>
          </div>

          {/* Selector de Hora */}
          <div className="space-y-2">
            <Label htmlFor="hora-entrega" className="text-sm font-medium">
              Hora de entrega *
            </Label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Select 
                value={horaEntrega || ''} 
                onValueChange={onHoraChange} 
                disabled={!fechaEntrega || cargandoHorarios}
              >
                <SelectTrigger className="pl-10">
                  <SelectValue 
                    placeholder={
                      cargandoHorarios 
                        ? "Cargando horarios..." 
                        : fechaEntrega 
                        ? "Selecciona hora" 
                        : "Primero selecciona fecha"
                    } 
                  />
                </SelectTrigger>
                <SelectContent>
                  {horariosDisponibles.length > 0 ? (
                    horariosDisponibles.map((horario) => (
                      <SelectItem key={horario} value={horario}>
                        {horario}
                      </SelectItem>
                    ))
                  ) : (
                    <div className="px-2 py-1.5 text-sm text-muted-foreground text-center">
                      {fechaEntrega ? "No hay horarios disponibles" : "Selecciona una fecha primero"}
                    </div>
                  )}
                </SelectContent>
              </Select>
            </div>
            <p className="text-xs text-muted-foreground">
              Horario de retiro en tienda
            </p>
          </div>
        </div>

        {/* Confirmación de programación - más discreta */}
        {fechaEntrega && horaEntrega && (
          <div className="p-2 bg-gray-50 border border-gray-200 rounded">
            <p className="text-sm text-gray-700">
              Programado para: <strong>{new Date(fechaEntrega).toLocaleDateString()}</strong> a las <strong>{horaEntrega}</strong>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}