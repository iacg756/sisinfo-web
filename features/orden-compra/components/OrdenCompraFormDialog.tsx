"use client";

import React, {useEffect, useMemo, useState} from "react";
import {
    CreateOrdenCompraDto,
    UpdateOrdenCompraDto,
    Proveedor,
    Producto,
    Orden_Compra
} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormSelect} from "@/components/shared/Form/FormSelect";
import {Button} from "@/components/ui/button";
import {Plus, Trash2} from "lucide-react";
import {FormInput} from "@/components/shared/Form/FormInput";
import {ScrollArea} from "@/components/ui/scroll-area";

interface OrdenCompraFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    proveedores: Proveedor[];
    productos: Producto[];
    loading: boolean;
    onSubmit: (data: CreateOrdenCompraDto | UpdateOrdenCompraDto) => Promise<void>;
    initialData?: Orden_Compra | null;
}

interface DetalleItem {
    productoId: number | null;
    cantidad: number;
    precio?: number; // Not used for create, but good for edit/display
}

export function OrdenCompraFormDialog({
    open,
    onOpenChange,
    proveedores,
    productos,
    loading,
    onSubmit,
    initialData,
}: OrdenCompraFormDialogProps) {
    const [proveedorId, setProveedorId] = useState<number | null>(null);
    const [detalles, setDetalles] = useState<DetalleItem[]>([{productoId: null, cantidad: 1}]);

    const isEditMode = !!initialData;

    useEffect(() => {
        if (open) {
            if (isEditMode && initialData) {
                setProveedorId(initialData.proveedor.id);
                setDetalles(initialData.detalles.map(d => ({
                    productoId: d.producto.id,
                    cantidad: d.cantidad,
                    precio: d.precio,
                })));
            } else {
                setProveedorId(null);
                setDetalles([{productoId: null, cantidad: 1}]);
            }
        }
    }, [open, isEditMode, initialData]);


    const proveedorOptions = useMemo(() =>
            proveedores.map(p => ({value: p.id.toString(), label: p.nombre})),
        [proveedores]
    );

    const productoOptions = useMemo(() =>
            productos.map(p => ({value: p.id.toString(), label: `${p.nombre} (Stock: ${p.stock})`})),
        [productos]
    );

    const handleSubmit = async () => {
        if (proveedorId && detalles.every(d => d.productoId && d.cantidad > 0)) {
            const dataToSubmit: CreateOrdenCompraDto = {
                proveedor_id: proveedorId,
                detalles: detalles.map(d => ({
                    productoId: d.productoId!,
                    cantidad: d.cantidad,
                })),
            };
            await onSubmit(dataToSubmit);
        }
    };

    const addDetalle = () => {
        setDetalles([...detalles, {productoId: null, cantidad: 1}]);
    };

    const removeDetalle = (index: number) => {
        if (detalles.length > 1) {
            setDetalles(detalles.filter((_, i) => i !== index));
        }
    };

    const updateDetalle = (index: number, field: keyof DetalleItem, value: number | null) => {
        const newDetalles = [...detalles];
        newDetalles[index] = {...newDetalles[index], [field]: value};
        setDetalles(newDetalles);
    };

    const isFormInvalid = !proveedorId || detalles.length === 0 || detalles.some(d => !d.productoId || d.cantidad <= 0);

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isEditMode ? "Editar Orden de Compra" : "Crear Nueva Orden de Compra"}
            onSubmit={handleSubmit}
            loading={loading}
            submitText={isEditMode ? "Actualizar Orden" : "Crear Orden"}
            loadingText={isEditMode ? "Actualizando..." : "Creando..."}
            submitDisabled={isFormInvalid}
            className="sm:max-w-2xl" // Wider dialog
        >
            <div className="grid gap-4 py-4">
                <FormSelect
                    id="proveedor"
                    label="Proveedor"
                    value={proveedorId?.toString()}
                    onValueChange={(value) => setProveedorId(parseInt(value))}
                    options={proveedorOptions}
                    placeholder="Selecciona un proveedor"
                    disabled={loading || isEditMode} // Disable provider change in edit mode
                />

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Productos</label>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addDetalle}
                            disabled={loading}
                        >
                            <Plus className="h-4 w-4 mr-1"/>
                            Agregar Producto
                        </Button>
                    </div>
                    <ScrollArea className="h-64 w-full rounded-md border p-4">
                        <div className="space-y-4">
                            {detalles.map((detalle, index) => (
                                <div key={index} className="grid grid-cols-[1fr_100px_auto] gap-2 items-end">
                                    <FormSelect
                                        id={`producto-${index}`}
                                        label={index === 0 ? "Producto" : ""}
                                        value={detalle.productoId?.toString()}
                                        onValueChange={(value) => updateDetalle(index, "productoId", parseInt(value))}
                                        options={productoOptions}
                                        placeholder="Selecciona un producto"
                                        disabled={loading}
                                    />
                                    <FormInput
                                        id={`cantidad-${index}`}
                                        label={index === 0 ? "Cantidad" : ""}
                                        type="number"
                                        min="1"
                                        value={detalle.cantidad.toString()}
                                        onChange={(e) => updateDetalle(index, "cantidad", parseInt(e.target.value) || 1)}
                                        disabled={loading}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => removeDetalle(index)}
                                        disabled={loading || detalles.length === 1}
                                    >
                                        <Trash2 className="h-4 w-4 text-destructive"/>
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>
            </div>
        </FormDialog>
    );
}
