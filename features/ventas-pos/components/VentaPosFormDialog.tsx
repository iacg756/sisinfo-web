"use client";

import React, {useEffect, useMemo, useState, useCallback} from "react";
import {
    CreateVentaPosDto,
    Venta_POS,
    SortOrder
} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {Button} from "@/components/ui/button";
import {Plus, Trash2} from "lucide-react";
import {Input} from "@/components/ui/input";
import {ScrollArea} from "@/components/ui/scroll-area";
import {Dialog, DialogContent, DialogHeader, DialogTitle} from "@/components/ui/dialog";
import {formatBoliviaDate} from "@/lib/utils/date";
import {useProductos} from "@/features/productos/hooks/useProductos";
import {ServerPaginatedCombobox} from "@/components/shared/Form/ServerPaginatedCombobox";

interface VentaPosFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit?: (data: CreateVentaPosDto) => Promise<void>;
    viewData?: Venta_POS | null;
    mode?: 'create' | 'view';
}

interface DetalleItem {
    productoId: number | null;
    cantidad: number;
    precio?: number;
    productoNombre?: string;
}

export function VentaPosFormDialog({
                                       open,
                                       onOpenChange,
                                       loading: formLoading,
                                       onSubmit,
                                       viewData,
                                       mode = 'create',
                                   }: VentaPosFormDialogProps) {
    const [detalles, setDetalles] = useState<DetalleItem[]>([{
        productoId: null,
        cantidad: 1,
        precio: 0,
        productoNombre: ''
    }]);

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
        setDetalles([{productoId: null, cantidad: 1, precio: 0, productoNombre: ''}]);
        setProductos([]);
        setProductSearch("");
        setProductPage(1);
    }, [setProductos]);

    useEffect(() => {
        if (open && !isViewMode) {
            resetForm();
            fetchProductos({
                page: 1,
                limit: 10,
                search: productSearch,
                searchFields: ["nombre", "codigo"],
                sortField: "nombre",
                sortOrder: SortOrder.ASC,
            });
        }

    }, [open, isViewMode, resetForm, productSearch]);

    useEffect(() => {
        setProductPage(1);
        setProductos([]); // Clear previous results
        fetchProductos({
            page: 1,
            limit: 10,
            search: productSearch,
            searchFields: ["nombre", "codigo"],
            sortField: "nombre",
            sortOrder: SortOrder.ASC,
        });
    }, [productSearch, setProductos]);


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
            append: true,
        });
    }, [paginationMeta, productos.length, productPage, fetchProductos, productSearch]);

    const productoOptions = useMemo(() =>
            productos.map(p => ({value: p.id.toString(), label: `${p.nombre} (Stock: ${p.stock})`})),
        [productos]
    );

    const handleSubmit = async () => {
        // TODO: Get user from auth context
        const vendedor_id = 12;
        if (onSubmit && detalles.every(d => d.productoId && d.cantidad > 0)) {
            const dataToSubmit: CreateVentaPosDto = {
                vendedor_id,
                detalles: detalles.map(d => ({
                    producto_id: d.productoId!,
                    cantidad: d.cantidad,
                })),
            };
            await onSubmit(dataToSubmit);
        }
    };

    const addDetalle = () => {
        setDetalles([...detalles, {productoId: null, cantidad: 1, precio: 0, productoNombre: ''}]);
    };

    const removeDetalle = (index: number) => {
        if (detalles.length > 1) {
            setDetalles(detalles.filter((_, i) => i !== index));
        }
    };

    const updateDetalle = (index: number, field: keyof DetalleItem, value: number | string | null) => {
        const newDetalles = [...detalles];
        const detalle = newDetalles[index];

        if (field === 'productoId' && typeof value === 'number') {
            const product = productos.find(p => p.id === value);
            if (product) {
                detalle.productoId = product.id;
                detalle.precio = product.precio;
                detalle.productoNombre = product.nombre;
            }
        } else if (field === 'cantidad' && typeof value === 'number') {
            detalle.cantidad = value;
        } else if (field === 'precio' && typeof value === 'number') {
            detalle.precio = value;
        } else if (field === 'productoNombre' && typeof value === 'string') {
            detalle.productoNombre = value;
        }
        setDetalles(newDetalles);
    };

    const isFormInvalid = detalles.length === 0 || detalles.some(d => !d.productoId || d.cantidad <= 0);

    const totalVenta = useMemo(() => {
        return detalles.reduce((acc, detalle) => {
            return acc + (detalle.precio || 0) * detalle.cantidad;
        }, 0);
    }, [detalles]);

    if (isViewMode && viewData) {
        return (
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="sm:max-w-3xl">
                    <DialogHeader>
                        <DialogTitle>Detalles de Venta #{viewData.id}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Vendedor</label>
                                <p className="text-base font-semibold">{viewData.vendedor.nombre}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Fecha de Creación</label>
                                <p className="text-base">{formatBoliviaDate(viewData.creadoEn, "dd/MM/yyyy HH:mm")}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium">Productos Vendidos</label>
                            <div className="rounded-md border">
                                <div
                                    className="rounded-t-md grid grid-cols-[1fr_120px_120px] gap-4 p-3 bg-muted/30 font-medium text-sm">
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
                                            <div className="text-right">{detalle.cantidad}</div>
                                            <div
                                                className="text-right">Bs. {Number(detalle.precioUnitarioCongelado).toFixed(2)}</div>
                                        </div>
                                    ))}
                                </ScrollArea>
                                <div
                                    className="rounded-b-md grid grid-cols-[1fr_120px_120px] gap-4 p-3 border-t bg-muted/30 font-semibold">
                                    <div>Total</div>
                                    <div></div>
                                    <div className="text-right">
                                        Bs. {Number(viewData.total).toFixed(2)}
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
            title="Crear Nueva Venta"
            onSubmit={handleSubmit}
            loading={formLoading}
            submitText="Crear Venta"
            loadingText="Creando..."
            submitDisabled={isFormInvalid}
        >
            <div className="grid gap-4 py-4">
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Productos</label>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addDetalle}
                            disabled={formLoading}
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
                                            emptyText={"No se encontraron productos."}
                                            disabled={formLoading}
                                        />
                                        <Input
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
                        <div
                            className="rounded-b-md grid grid-cols-[1fr_120px] gap-4 p-3 border-t bg-muted font-semibold">
                            <div>Total</div>
                            <div className="text-right">
                                Bs. {totalVenta.toFixed(2)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </FormDialog>
    );
}
