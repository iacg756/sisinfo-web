"use client"

import {useCallback, useMemo, useState} from "react"
import {useCarrito} from "@/features/usuario/carrito/hooks/useCarrito"
import {CarritoTable} from "@/features/usuario/carrito/components/carritoTable/CarritoTable"
import {DeleteCarritoDialog} from "@/features/usuario/carrito/components/DeleteCarritoDialog"
import {Button} from "@/components/ui/button"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert"
import {AlertCircle, DollarSign} from "lucide-react"
import {Detalle_Carrito} from "@/types"
import {getCarritoColumns} from "@/features/usuario/carrito/components/carritoTable/CarritoTableColumns"
import { DeleteSelectedCarritoDialog } from "@/features/usuario/carrito/components/DeleteSelectedCarritoDialog"

export default function CarritoPage() {
    const {
        detallesCarrito,
        actualizarCantidad,
        eliminarProducto,
        eliminarProductos,
        loading,
        error,
        totalPrecio,
        clearError,
    } = useCarrito()

    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
    const [deletingDetail, setDeletingDetail] = useState<Detalle_Carrito | null>(null)
    const [loadingDetailId, setLoadingDetailId] = useState<number | null>(null)
    const [isDeleteSelectedDialogOpen, setIsDeleteSelectedDialogOpen] = useState(false)
    const [deletingDetails, setDeletingDetails] = useState<Detalle_Carrito[]>([])

    const handleUpdateQuantity = async (detalleId: number, newQuantity: number) => {
        setLoadingDetailId(detalleId)
        try {
            await actualizarCantidad(detalleId, newQuantity)
        } catch (e) {
            console.error(e)
        } finally {
            setLoadingDetailId(null)
        }
    }

    const handleOpenDeleteDialog = useCallback((detalle: Detalle_Carrito) => {
        setDeletingDetail(detalle)
        setIsDeleteDialogOpen(true)
        clearError()
    }, [clearError])

    const handleDelete = async () => {
        if (deletingDetail) {
            await eliminarProducto(deletingDetail.id)
            setIsDeleteDialogOpen(false)
            setDeletingDetail(null)
        }
    }

    const handleOpenDeleteSelectedDialog = useCallback((detalles: Detalle_Carrito[]) => {
        setDeletingDetails(detalles);
        setIsDeleteSelectedDialogOpen(true);
        clearError();
    }, [clearError]);

    const handleDeleteSelected = async () => {
        const idsToDelete = deletingDetails.map(d => d.id);
        await eliminarProductos(idsToDelete);
        setIsDeleteSelectedDialogOpen(false);
        setDeletingDetails([]);
    }

    const columns = useMemo(() => getCarritoColumns({
        onDelete: handleOpenDeleteDialog,
        onUpdateQuantity: handleUpdateQuantity,
        loadingDetailId,
    }), [handleOpenDeleteDialog, handleUpdateQuantity, loadingDetailId]);

    return (
        <div className="flex flex-col flex-1 space-y-8 p-4 sm:p-6 md:p-8">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Carrito de Compras</h2>
                    <p className="text-muted-foreground">
                        Revisa y gestiona los productos en tu carrito.
                    </p>
                </div>
            </div>

            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {loading ? (
                <p>Cargando carrito...</p>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-3">
                        <CarritoTable
                            columns={columns}
                            data={detallesCarrito}
                            loadingDetailId={loadingDetailId}
                            onDeleteSelected={handleOpenDeleteSelectedDialog}
                        />
                    </div>

                    <div className="lg:col-span-1">
                        <Card className="sticky top-4">
                            <CardHeader>
                                <CardTitle className="text-xl">Resumen de Pago</CardTitle>
                                <CardDescription>Detalles de tu orden</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div
                                    className="flex items-center justify-between font-semibold text-lg border-t pt-4">
                                <span className="flex items-center">
                                    <DollarSign className="w-5 h-5 mr-2 text-primary"/>
                                    Total a Pagar:
                                </span>
                                    <span className="font-extrabold text-2xl text-primary font-mono">
                                    ${totalPrecio.toFixed(2)}
                                </span>
                                </div>

                                <Button
                                    className="w-full text-lg py-6 shadow-lg hover:shadow-xl transition-all"
                                    disabled={detallesCarrito.length === 0}
                                    onClick={() => alert("Función 'Proceder al Pago' no implementada. Total: $" + totalPrecio.toFixed(2))}
                                >
                                    Proceder al Pago
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}

            <DeleteCarritoDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                detalle={deletingDetail}
                loading={loading}
                onDelete={handleDelete}
            />

            <DeleteSelectedCarritoDialog
                open={isDeleteSelectedDialogOpen}
                onOpenChange={setIsDeleteSelectedDialogOpen}
                onConfirm={handleDeleteSelected}
                loading={loading}
                selectedCount={deletingDetails.length}
            />
        </div>
    )
}