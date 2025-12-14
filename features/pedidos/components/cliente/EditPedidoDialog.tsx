"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Pedido, SortOrder, UpdatePedidoDto } from "@/types";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProductos } from "@/features/productos/hooks/useProductos";
import { ServerPaginatedCombobox } from "@/components/shared/Form/ServerPaginatedCombobox";
import { MapPin, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { LocationMap } from "@/features/checkout/components/LocationMap";

interface EditPedidoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    pedido: Pedido | null;
    onUpdate: (id: number, data: UpdatePedidoDto) => Promise<boolean>;
}

interface DetalleItem {
    producto_id: number;
    nombre: string;
    cantidad: number;
    precio: number;
}

export function EditPedidoDialog({ open, onOpenChange, pedido, onUpdate }: EditPedidoDialogProps) {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);

    // Form States
    const [detalles, setDetalles] = useState<DetalleItem[]>([]);
    const [address, setAddress] = useState("");
    const [notes, setNotes] = useState("");
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [deliveryDate, setDeliveryDate] = useState("");
    const [deliveryTime, setDeliveryTime] = useState("");

    // Products Search
    const { productos, paginationMeta, loading: productosLoading, fetchProductos } = useProductos();
    const [productSearch, setProductSearch] = useState("");
    const [productPage, setProductPage] = useState(1);

    useEffect(() => {
        if (open && pedido) {
            // Initialize form with pedido data
            setDetalles(pedido.detalles?.map(d => ({
                producto_id: d.producto_id,
                nombre: d.nombre || d.producto?.nombre || "",
                cantidad: d.cantidad,
                precio: Number(d.precioUnitarioCongelado)
            })) || []);

            setAddress(pedido.direccion_envio || "");
            setNotes(pedido.notas || "");

            if (pedido.latitud && pedido.longitud) {
                setLocation({ lat: Number(pedido.latitud), lng: Number(pedido.longitud) });
            } else {
                setLocation(null);
            }

            if (pedido.fecha_entrega) {
                const dateObj = new Date(pedido.fecha_entrega);
                setDeliveryDate(dateObj.toISOString().split('T')[0]);
                setDeliveryTime(dateObj.toTimeString().slice(0, 5));
            } else {
                setDeliveryDate("");
                setDeliveryTime("");
            }

            // Fetch initial products
            fetchProductos({
                page: 1,
                limit: 10,
                sortField: "nombre",
                sortOrder: SortOrder.ASC,
            });
        }
    }, [open, pedido, fetchProductos]);

    useEffect(() => {
        if (open) {
            fetchProductos({
                page: 1,
                limit: 10,
                search: productSearch,
                searchFields: ["nombre", "codigo"],
                sortField: "nombre",
                sortOrder: SortOrder.ASC,
            });
        }
    }, [productSearch, open, fetchProductos]);


    const handleAddProduct = (value: string) => {
        const prodId = parseInt(value);
        const product = productos.find(p => p.id === prodId);
        if (product) {
            // Check if already exists
            const existing = detalles.find(d => d.producto_id === prodId);
            if (existing) {
                setDetalles(detalles.map(d => d.producto_id === prodId ? { ...d, cantidad: d.cantidad + 1 } : d));
            } else {
                setDetalles([...detalles, {
                    producto_id: product.id,
                    nombre: product.nombre,
                    cantidad: 1,
                    precio: product.precio
                }]);
            }
        }
    };

    const handleRemoveProduct = (index: number) => {
        setDetalles(detalles.filter((_, i) => i !== index));
    };

    const handleQuantityChange = (index: number, qty: number) => {
        if (qty < 1) return;
        setDetalles(detalles.map((d, i) => i === index ? { ...d, cantidad: qty } : d));
    };

    const handleSubmit = async () => {
        if (!pedido) return;
        setLoading(true);

        try {
            const updateData: UpdatePedidoDto = {
                direccion_envio: address,
                notas: notes,
                latitud: location?.lat,
                longitud: location?.lng,
                cambios: detalles.map(d => ({
                    producto_id: d.producto_id,
                    cantidad: d.cantidad,
                    precio_unitario: d.precio
                }))
            };

            if (deliveryDate && deliveryTime) {
                updateData.fecha_entrega = new Date(`${deliveryDate}T${deliveryTime}`);
            }

            const success = await onUpdate(pedido.id, updateData);
            if (success) {
                toast({ title: "Pedido actualizado", description: "Los cambios se han guardado correctamente." });
                onOpenChange(false);
            } else {
                toast({ title: "Error", description: "No se pudo actualizar el pedido.", variant: "destructive" });
            }
        } catch (error) {
            console.error(error);
            toast({ title: "Error", description: "Ocurrió un error inesperado.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    const productoOptions = useMemo(() =>
        productos.map(p => ({ value: p.id.toString(), label: `${p.nombre} - Bs. ${p.precio}` })),
        [productos]
    );

    const loadMoreProducts = () => {
        if (!paginationMeta || productos.length >= paginationMeta.totalItems) return;
        fetchProductos({
            page: productPage + 1,
            limit: 10,
            search: productSearch,
            append: true,
            sortField: "nombre",
            sortOrder: SortOrder.ASC,
        });
        setProductPage(prev => prev + 1);
    };

    const total = detalles.reduce((acc, curr) => acc + (curr.cantidad * curr.precio), 0);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-hidden flex flex-col p-0">
                <DialogHeader className="px-6 py-4 border-b">
                    <DialogTitle>Editar Pedido #{pedido?.id}</DialogTitle>
                </DialogHeader>

                <Tabs defaultValue="items" className="flex-1 flex flex-col overflow-hidden">
                    <div className="px-6 pt-2">
                        <TabsList className="w-full">
                            <TabsTrigger value="items" className="flex-1">Productos ({detalles.length})</TabsTrigger>
                            <TabsTrigger value="delivery" className="flex-1">Entrega</TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value="items" className="flex-1 flex flex-col overflow-hidden p-0 m-0">
                        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
                            <div className="space-y-2">
                                <Label>Agregar Producto</Label>
                                <ServerPaginatedCombobox
                                    id="add-product"
                                    value=""
                                    onSelect={handleAddProduct}
                                    options={productoOptions}
                                    totalCount={paginationMeta?.totalItems || 0}
                                    isLoading={productosLoading}
                                    fetchNextPage={loadMoreProducts}
                                    onSearchChange={setProductSearch}
                                    placeholder="Buscar para agregar..."
                                    emptyText="No encontrado"
                                />
                            </div>

                            <div className="space-y-3">
                                <Label>Items en el pedido</Label>
                                {detalles.length === 0 ? (
                                    <p className="text-sm text-muted-foreground text-center py-4 border rounded-md border-dashed">El carrito está vacío</p>
                                ) : (
                                    <div className="space-y-2">
                                        {detalles.map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between gap-3 p-3 border rounded-lg bg-card">
                                                <div className="flex-1 overflow-hidden">
                                                    <p className="font-medium truncate">{item.nombre}</p>
                                                    <p className="text-xs text-muted-foreground">Bs. {Number(item.precio).toFixed(2)} c/u</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Input
                                                        type="number"
                                                        min="1"
                                                        className="w-16 h-8"
                                                        value={item.cantidad}
                                                        onChange={(e) => handleQuantityChange(idx, parseInt(e.target.value) || 1)}
                                                    />
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleRemoveProduct(idx)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="p-4 border-t bg-muted/20 flex justify-between items-center px-6">
                            <span className="font-semibold">Total Estimado:</span>
                            <span className="text-lg font-bold">Bs. {total.toFixed(2)}</span>
                        </div>
                    </TabsContent>

                    <TabsContent value="delivery" className="flex-1 overflow-y-auto p-6 space-y-4 m-0">
                        {pedido?.tipo_entrega !== 'retiro_tienda' && (
                            <>
                                <div className="space-y-2">
                                    <Label>Dirección</Label>
                                    <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Dirección de entrega" />
                                </div>

                                <div className="space-y-2">
                                    <Label>Notas / Referencias</Label>
                                    <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Instrucciones para el repartidor" className="resize-none h-20" />
                                </div>
                            </>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Fecha Entrega</Label>
                                <Input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Hora Entrega</Label>
                                <Input type="time" value={deliveryTime} onChange={(e) => setDeliveryTime(e.target.value)} />
                            </div>
                        </div>

                        {pedido?.tipo_entrega !== 'retiro_tienda' && (
                            <div className="space-y-2 pt-2">
                                <Label className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4" /> Ubicación (Opcional)
                                </Label>
                                <div className="h-48 w-full rounded-md border overflow-hidden relative">
                                    <LocationMap onLocationSelect={setLocation} initialLocation={location} />
                                </div>
                                {location && (
                                    <p className="text-xs text-muted-foreground text-center">
                                        Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                                    </p>
                                )}
                            </div>
                        )}
                    </TabsContent>
                </Tabs>

                <DialogFooter className="px-6 py-4 border-t gap-2">
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>Cancelar</Button>
                    <Button onClick={handleSubmit} disabled={loading || detalles.length === 0}>
                        {loading ? "Guardando..." : "Guardar Cambios"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
