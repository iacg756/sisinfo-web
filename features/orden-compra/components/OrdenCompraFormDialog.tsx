"use client";

import React, {useEffect, useMemo, useState, useCallback} from "react";
import {
    CreateOrdenCompraDto,
    Proveedor,
    Producto,
    Orden_Compra,
    SortOrder
} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormSelect} from "@/components/shared/Form/FormSelect";
import {Button} from "@/components/ui/button";
import {Plus, Trash2} from "lucide-react";
import {FormInput} from "@/components/shared/Form/FormInput";
import {ScrollArea} from "@/components/ui/scroll-area";
import {Dialog, DialogContent, DialogHeader, DialogTitle} from "@/components/ui/dialog";
import {Badge} from "@/components/ui/badge";
import {format} from "date-fns";
import {useProductos} from "@/features/productos/hooks/useProductos";
import {ServerPaginatedCombobox} from "@/components/shared/Form/ServerPaginatedCombobox";

interface OrdenCompraFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    proveedores: Proveedor[];
    loading: boolean;
    onSubmit?: (data: CreateOrdenCompraDto) => Promise<void>;
    viewData?: Orden_Compra | null;
    mode?: 'create' | 'view';
}

interface DetalleItem {
    productoId: number | null;
    cantidad: number;
    precio?: number;
}

export function OrdenCompraFormDialog({
                                          open,
                                          onOpenChange,
                                          proveedores,
                                          loading: formLoading,
                                          onSubmit,
                                          viewData,
                                          mode = 'create',
                                      }: OrdenCompraFormDialogProps) {
    const [proveedorId, setProveedorId] = useState<number | null>(null);
    const [detalles, setDetalles] = useState<DetalleItem[]>([{productoId: null, cantidad: 1}]);

    const {
        productos,
        paginationMeta,
        loading: productosLoading,
        fetchProductos,
        setProductos,
    } = useProductos();

    const [productSearch, setProductSearch] = useState("");
    const [productPage, setProductPage] = useState(1);

    const isViewMode = mode === 'view';

    const resetForm = useCallback(() => {
        setProveedorId(null);
        setDetalles([{productoId: null, cantidad: 1}]);
        setProductos([]);
        setProductSearch("");
        setProductPage(1);
    }, [setProductos]);

    useEffect(() => {
        if (open && !isViewMode) {
            resetForm();
        }
    }, [open, isViewMode, resetForm]);

    useEffect(() => {
        if (proveedorId) {
            setProductPage(1);
            setProductos([]); // Clear previous results
            fetchProductos({
                page: 1,
                limit: 10,
                search: productSearch,
                searchFields: ["nombre", "codigo"],
                sortField: "nombre",
                sortOrder: SortOrder.ASC,
                filter: {"proveedor.id": proveedorId},
            });
        } else {
            setProductos([]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [proveedorId, productSearch]);


    const loadMoreProducts = useCallback(() => {
        if (!paginationMeta || productos.length >= paginationMeta.totalItems) return;

        const nextPage = productPage + 1;
        setProductPage(nextPage);
        fetchProductos({
            page: nextPage,
            limit: 10,
            search: productSearch,
            searchFields: ["nombre", "codigo"],
            sortField: "nombre",
            sortOrder: SortOrder.ASC,
            filter: {"proveedor.id": proveedorId},
            append: true,
        });
    }, [paginationMeta, productos.length, productPage, fetchProductos, productSearch, proveedorId]);


    const handleProviderChange = (value: string) => {
        const newProviderId = parseInt(value);
        setProveedorId(newProviderId);
        setDetalles([{productoId: null, cantidad: 1}]);
    };

    const proveedorOptions = useMemo(() =>
            proveedores.map(p => ({value: p.id.toString(), label: p.nombre})),
        [proveedores]
    );

    const productoOptions = useMemo(() =>
            productos.map(p => ({value: p.id.toString(), label: `${p.nombre} (Stock: ${p.stock})`})),
        [productos]
    );

    const handleSubmit = async () => {
        if (onSubmit && proveedorId && detalles.every(d => d.productoId && d.cantidad > 0)) {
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

    if (isViewMode && viewData) {
        return (
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="sm:max-w-3xl">
                    <DialogHeader>
                        <DialogTitle>Detalles de Orden de Compra #{viewData.id}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Proveedor</label>
                                <p className="text-base font-semibold">{viewData.proveedor.nombre}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Fecha de Creación</label>
                                <p className="text-base">{format(new Date(viewData.fechaCreacion), "dd/MM/yyyy HH:mm")}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Estado</label>
                                <div className="mt-1">
                                    <Badge variant={
                                        viewData.estado === "recibido" ? "default" :
                                            viewData.estado === "pendiente" ? "secondary" :
                                                "destructive"
                                    }>
                                        {viewData.estado.charAt(0).toUpperCase() + viewData.estado.slice(1)}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium">Productos Solicitados</label>
                            <div className="rounded-md border">
                                <div
                                    className="rounded-t-md grid grid-cols-[1fr_120px_120px] gap-4 p-3 bg-muted font-medium text-sm">
                                    <div>Producto</div>
                                    <div className="text-right">Cantidad</div>
                                    <div className="text-right">Precio Unit.</div>
                                </div>
                                <ScrollArea className="max-h-80">
                                    {viewData.detalles?.map((detalle, index) => (
                                        <div
                                            key={index}
                                            className="grid grid-cols-[1fr_120px_120px] gap-4 p-3 border-t items-center"
                                        >
                                            <div className="font-medium">{detalle.producto.nombre}</div>
                                            <div className="text-right">{detalle.cantidadSolicitada}</div>
                                            <div
                                                className="text-right">${parseFloat(detalle.producto.precio).toFixed(2)}</div>
                                        </div>
                                    ))}
                                </ScrollArea>
                                <div
                                    className="rounded-b-md grid grid-cols-[1fr_120px_120px] gap-4 p-3 border-t bg-muted font-semibold">
                                    <div>Total</div>
                                    <div className="text-right">
                                        {viewData.detalles?.reduce((sum, d) => sum + d.cantidadSolicitada, 0) || 0}
                                    </div>
                                    <div className="text-right">
                                        ${viewData.detalles?.reduce((sum, d) => sum + (d.cantidadSolicitada * parseFloat(d.producto.precio)), 0).toFixed(2) || '0.00'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Crear Nueva Orden de Compra"
            onSubmit={handleSubmit}
            loading={formLoading}
            submitText="Crear Orden"
            loadingText="Creando..."
            submitDisabled={isFormInvalid}
        >
            <div className="grid gap-4 py-4">
                <FormSelect
                    id="proveedor"
                    label="Proveedor"
                    value={proveedorId?.toString()}
                    onValueChange={handleProviderChange}
                    options={proveedorOptions}
                    placeholder="Selecciona un proveedor"
                    disabled={formLoading}
                />

                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Productos</label>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addDetalle}
                            disabled={formLoading || !proveedorId}
                        >
                            <Plus className="h-4 w-4 mr-1"/>
                            Agregar Producto
                        </Button>
                    </div>
                    <div className="rounded-md border">
                        <div
                            className="rounded-t-md grid grid-cols-[1fr_140px_48px] gap-3 p-3 border-b-[1px] font-medium text-sm">
                            <div>Producto</div>
                            <div>Cantidad</div>
                            <div></div>
                        </div>
                        <ScrollArea className="max-h-96 overflow-y-auto">
                            <div className="p-3 space-y-3">
                                {detalles.map((detalle, index) => (
                                    <div key={index} className="grid grid-cols-[1fr_140px_48px] gap-3 items-center">
                                        <ServerPaginatedCombobox
                                            id={`producto-${index}`}
                                            value={detalle.productoId?.toString()}
                                            onSelect={(value) => updateDetalle(index, "productoId", parseInt(value))}
                                            options={productoOptions}
                                            totalCount={paginationMeta?.totalItems || 0}
                                            isLoading={productosLoading}
                                            fetchNextPage={loadMoreProducts}
                                            onSearchChange={setProductSearch}
                                            placeholder="Buscar producto..."
                                            searchPlaceholder="Buscar por nombre o código..."
                                            emptyText={!proveedorId ? "Selecciona un proveedor primero." : "No se encontraron productos."}
                                            disabled={formLoading || !proveedorId}
                                        />
                                        <FormInput
                                            id={`cantidad-${index}`}
                                            type="number"
                                            min="1"
                                            value={detalle.cantidad.toString()}
                                            onChange={(e) => updateDetalle(index, "cantidad", parseInt(e.target.value) || 1)}
                                            disabled={formLoading}
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => removeDetalle(index)}
                                            disabled={formLoading || detalles.length === 1}
                                        >
                                            <Trash2 className="h-4 w-4 text-destructive"/>
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </div>
                </div>
            </div>
        </FormDialog>
    );
}
