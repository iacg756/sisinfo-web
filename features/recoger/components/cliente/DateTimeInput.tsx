"use client"


import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DateTimeInputProps {
  date: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
  time: string | undefined;
  onTimeChange: (time: string | undefined) => void;
  fromDate?: Date;
  toDate?: Date;
  labelDate?: string;
  labelTime?: string;
}

export function DateTimeInput({
  date,
  onDateChange,
  time,
  onTimeChange,
  fromDate,
  toDate,
  labelDate = "Fecha",
  labelTime = "Hora"
}: DateTimeInputProps) {
  const [open, setOpen] = React.useState(false)

  // Formato DD/MM/YYYY
  const formatDate = (d?: Date) =>
    d ? `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth()+1).toString().padStart(2, "0")}/${d.getFullYear()}` : "Ingresar fecha"

  return (
    <div className="flex gap-4">
      <div className="flex flex-col gap-3">
        <Label htmlFor="date-picker" className="px-1">
          {labelDate}
        </Label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              id="date-picker"
              className="w-36 justify-between font-normal"
            >
              {formatDate(date)}
              <ChevronDownIcon />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              onSelect={(d) => {
                onDateChange(d)
                setOpen(false)
              }}
              fromDate={fromDate}
              toDate={toDate}
              disabled={fromDate && toDate ? [{ before: fromDate }, { after: toDate }] : undefined}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex flex-col gap-3">
        <Label htmlFor="time-picker" className="px-1">
          {labelTime}
        </Label>
        <Input
          type="time"
          id="time-picker"
          step="60"
          value={time ?? ""}
          onChange={e => onTimeChange(e.target.value)}
          className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          min="08:00"
          max="20:00"
        />
      </div>
    </div>
  )
}
