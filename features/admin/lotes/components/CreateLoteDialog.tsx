"use client";

import React, {useState} from "react";
import {CreateLoteDto, Producto} from "@/types";
import {Button} from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {cn} from "@/lib/utils/cn";
import {Check, ChevronsUpDown} from "lucide-react";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem} from "@/components/ui/command";

interface CreateLoteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    productos: Producto[];
    loading: boolean;
    handleCreate: (data: CreateLoteDto) => Promise<void>;
}

export function CreateLoteDialog({
    open,
    onOpenChange,
    productos,
    loading,
    handleCreate
}: CreateLoteDialogProps) {
    const [codigoLote, setCodigoLote] = useState("");
    const [cantidad, setCantidad] = useState(0);
    const [fechaVencimiento, setFechaVencimiento] = useState("");
    const [productoId, setProductoId] = useState<number | null>(null);
    const [comboOpen, setComboOpen] = useState(false);

    const onCreate = async () => {
        if (productoId) {
            await handleCreate({
                codigoLote,
                cantidad,
                productoId,
                ...(fechaVencimiento && {fechaVencimiento: new Date(fechaVencimiento)}),
            });
            setCodigoLote("");
            setCantidad(0);
            setFechaVencimiento("");
            setProductoId(null);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Crear Nuevo Lote</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="producto" className="text-right">
                            Producto
                        </Label>
                        <Popover open={comboOpen} onOpenChange={setComboOpen}>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    role="combobox"
                                    aria-expanded={comboOpen}
                                    className="w-[300px] justify-between"
                                >
                                    {productoId
                                        ? productos.find((producto) => producto.id === productoId)?.nombre
                                        : "Selecciona un producto..."}
                                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50"/>
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[300px] p-0">
                                <Command>
                                    <CommandInput placeholder="Buscar producto..."/>
                                    <CommandEmpty>No se encontró el producto.</CommandEmpty>
                                    <CommandGroup>
                                        {productos.map((producto) => (
                                            <CommandItem
                                                key={producto.id}
                                                value={producto.nombre}
                                                onSelect={() => {
                                                    setProductoId(producto.id);
                                                    setComboOpen(false);
                                                }}
                                            >
                                                <Check
                                                    className={cn(
                                                        "mr-2 h-4 w-4",
                                                        productoId === producto.id ? "opacity-100" : "opacity-0"
                                                    )}
                                                />
                                                {producto.nombre}
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                </Command>
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="codigoLote" className="text-right">
                            Código de Lote
                        </Label>
                        <Input
                            id="codigoLote"
                            value={codigoLote}
                            onChange={(e) => setCodigoLote(e.target.value)}
                            className="col-span-3"
                            placeholder="Ej. LOTE-001"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="cantidad" className="text-right">
                            Cantidad
                        </Label>
                        <Input
                            id="cantidad"
                            type="number"
                            value={cantidad}
                            onChange={(e) => setCantidad(Number(e.target.value))}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="fechaVencimiento" className="text-right">
                            Fecha Vencimiento
                        </Label>
                        <Input
                            id="fechaVencimiento"
                            type="date"
                            value={fechaVencimiento}
                            onChange={(e) => setFechaVencimiento(e.target.value)}
                            className="col-span-3"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={onCreate} disabled={loading || !productoId}>
                        {loading ? "Creando..." : "Crear Lote"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
