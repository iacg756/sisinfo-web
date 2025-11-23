"use client";

import React from 'react';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon } from 'lucide-react';
import { DateTimeInput } from './DateTimeInput';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

interface SelectorProgramacionProps {
  fechaEntrega: string | undefined;
  horaEntrega: string | undefined;
  onFechaChange: (fecha: string | undefined) => void;
  onHoraChange: (hora: string | undefined) => void;
}

export function SelectorProgramacion({
  fechaEntrega,
  horaEntrega,
  onFechaChange,
  onHoraChange,
}: SelectorProgramacionProps) {
  const [open, setOpen] = React.useState(false);
  const date = fechaEntrega ? new Date(fechaEntrega + "T00:00:00") : undefined;

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setOpen(false);
    if (selectedDate) {
      const formattedDate = selectedDate.toISOString().split('T')[0];
      onFechaChange(formattedDate);
    } else {
      onFechaChange(undefined);
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0); 
  const next7days = new Date();
  next7days.setDate(today.getDate() + 7);
  next7days.setHours(23, 59, 59, 999);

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
            <DateTimeInput
              date={date}
              onDateChange={(d) => {
                handleDateSelect(d);
              }}
              time={horaEntrega}
              onTimeChange={(t) => onHoraChange(t)}
              fromDate={today}
              toDate={next7days}
              labelDate="Fecha de entrega"
              labelTime="Hora de entrega"
            />
            <p className="text-xs text-muted-foreground">
              Selecciona una fecha dentro de los próximos 7 días
            </p>
          </div>
        </div>

        {fechaEntrega && horaEntrega && (
          <div>
            <p className="text-sm font-medium">
              Programado para: <strong>{format(new Date(fechaEntrega + "T00:00:00"), "PPP")}</strong> a las <strong>{horaEntrega}</strong>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}