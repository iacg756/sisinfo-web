"use client"

import * as React from "react"
import { CalendarIcon, X } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

interface PedidoFilterBarProps {
    search: string
    onSearchChange: (value: string) => void
    status: string
    onStatusChange: (value: string) => void
    dateRange: DateRange | undefined
    onDateRangeChange: (range: DateRange | undefined) => void
    onReset: () => void
}

export function PedidoFilterBar({
    search,
    onSearchChange,
    status,
    onStatusChange,
    dateRange,
    onDateRangeChange,
    onReset,
}: PedidoFilterBarProps) {
    return (
        <div className="flex flex-col gap-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">

                {/* Search Input */}
                <div className="w-full md:w-1/3">
                    <Input
                        placeholder="Buscar por ID o producto..."
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full"
                    />
                </div>

                {/* Status Select */}
                <div className="w-full md:w-1/4">
                    <Select value={status} onValueChange={onStatusChange}>
                        <SelectTrigger>
                            <SelectValue placeholder="Estado del pedido" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="todos">Todos los estados</SelectItem>
                            <SelectItem value="pendiente">Pendiente</SelectItem>
                            <SelectItem value="en_camino">En Camino</SelectItem>
                            <SelectItem value="entregado">Entregado</SelectItem>
                            <SelectItem value="cancelado">Cancelado</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Date Range Picker */}
                <div className="w-full md:w-auto">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                id="date"
                                variant={"outline"}
                                className={cn(
                                    "w-full md:w-[260px] justify-start text-left font-normal",
                                    !dateRange && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dateRange?.from ? (
                                    dateRange.to ? (
                                        <>
                                            {format(dateRange.from, "LLL dd, y", { locale: es })} -{" "}
                                            {format(dateRange.to, "LLL dd, y", { locale: es })}
                                        </>
                                    ) : (
                                        format(dateRange.from, "LLL dd, y", { locale: es })
                                    )
                                ) : (
                                    <span>Filtrar por fecha</span>
                                )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <div className="p-3 border-b space-y-3">
                                <div className="text-sm font-medium text-muted-foreground mb-1">Rango de fechas manual</div>
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="Desde (DD/MM/YYYY)"
                                        className="h-8 text-xs"
                                        onChange={(e) => {
                                            const date = e.target.value;
                                            if (date.length === 10) {
                                                const parts = date.split('/');
                                                if (parts.length === 3) {
                                                    const newDate = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
                                                    if (!isNaN(newDate.getTime())) {
                                                        const newRange = { to: dateRange?.to, from: newDate };
                                                        onDateRangeChange(newRange);
                                                    }
                                                }
                                            }
                                        }}
                                    />
                                    <Input
                                        placeholder="Hasta (DD/MM/YYYY)"
                                        className="h-8 text-xs"
                                        onChange={(e) => {
                                            const date = e.target.value;
                                            if (date.length === 10) {
                                                const parts = date.split('/');
                                                if (parts.length === 3) {
                                                    const newDate = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
                                                    if (!isNaN(newDate.getTime())) {
                                                        const newRange = { from: dateRange?.from, to: newDate };
                                                        if (!newRange.from) newRange.from = newDate;
                                                        onDateRangeChange(newRange);
                                                    }
                                                }
                                            }
                                        }}
                                    />
                                </div>
                            </div>
                            <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={dateRange?.from}
                                selected={dateRange}
                                onSelect={onDateRangeChange}
                                numberOfMonths={2}
                                locale={es}
                            />
                        </PopoverContent>
                    </Popover>
                </div>

                {/* Reset Button */}
                {(search || status !== "todos" || dateRange) && (
                    <Button
                        variant="ghost"
                        onClick={onReset}
                        className="h-10 px-3 md:ml-auto"
                    >
                        <X className="mr-2 h-4 w-4" />
                        Limpiar filtros
                    </Button>
                )}
            </div>
        </div>
    )
}
