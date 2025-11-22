"use client";

import React from 'react';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

interface SelectorProgramacionProps {
  fechaEntrega: string | undefined;
  horaEntrega: string | undefined;
  onFechaChange: (fecha: string) => void;
  onHoraChange: (hora: string) => void;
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
            <Label htmlFor="fecha-entrega" className="text-sm font-medium">
              Fecha de entrega *
            </Label>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  id="date-picker"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Seleccione una fecha</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={handleDateSelect}
                  disabled={{ before: today, after: next7days }}
                  initialFocus
                  captionLayout="dropdown"
                  fromDate={today}
                  toDate={next7days}
                />
              </PopoverContent>
            </Popover>
            <p className="text-xs text-muted-foreground">
              Selecciona una fecha dentro de los próximos 7 días
            </p>
          </div>

          {/* Selector de Hora */}
          <div className="space-y-2">
            <Label htmlFor="time-picker" className="text-sm font-medium">
              Hora de entrega *
            </Label>
            <Input
              id="time-picker"
              type="time"
              value={horaEntrega}
              onChange={(e) => onHoraChange(e.target.value)}
              disabled={!fechaEntrega}
              step="1"
              className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            />
            <p className="text-xs text-muted-foreground">
              Horario de retiro en tienda
            </p>
          </div>
        </div>

        {/* Confirmación de programación - más discreta */}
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