"use client"

import {useCallback, useMemo, useState} from "react"
import {useCarrito} from "@/features/usuario/carrito/hooks/useCarrito"
import {CarritoTable} from "@/features/usuario/carrito/components/carritoTable/CarritoTable"
import {DeleteCarritoDialog} from "@/features/usuario/carrito/components/DeleteCarritoDialog"
import {ClearCartDialog} from "@/features/usuario/carrito/components/ClearCartDialog"
import {Button} from "@/components/ui/button"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {Loader2, DollarSign} from "lucide-react"
import {Detalle_Carrito} from "@/types"
import {getCarritoColumns} from "@/features/usuario/carrito/components/carritoTable/CarritoTableColumns"

export default function CarritoPage() {
    const {
        detallesCarrito,
        actualizarCantidad,
        eliminarProducto,
        limpiarCarrito,
        reloadCarrito,
        loading,
        error,
        totalPrecio,
        estaVacio,
    } = useCarrito()

    const [detalleEliminar, setDetalleEliminar] = useState<Detalle_Carrito | null>(null)
    const [openClearCart, setOpenClearCart] = useState(false)
    const [loadingDetailId, setLoadingDetailId] = useState<number | null>(null)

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
        setDetalleEliminar(detalle)
    }, [])

    const handleOpenClearCartDialog = useCallback(() => {
        setOpenClearCart(true)
    }, [])

    const columns = useMemo(() => getCarritoColumns({
        onDelete: handleOpenDeleteDialog,
        onUpdateQuantity: handleUpdateQuantity,
        loadingDetailId,
    }), [handleOpenDeleteDialog, handleUpdateQuantity, loadingDetailId]);


    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin w-6 h-6 mr-2"/>
                Cargando carrito...
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-4 text-red-600">
                Error: {error}
                <Button onClick={reloadCarrito} variant="outline" className="ml-2">
                    Reintentar
                </Button>
            </div>
        )
    }

    return (
        <div className="p-4 sm:p-6 space-y-6">
            <h1 className="text-2xl font-bold">Carrito de Compras</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-3">
                    <CarritoTable
                        columns={columns}
                        data={detallesCarrito}
                        onClearCart={handleOpenClearCartDialog}
                        estaVacio={estaVacio}
                        loadingDetailId={loadingDetailId}
                    />
                </div>

                <div className="lg:col-span-3">
                    <Card className="sticky top-4">
                        <CardHeader>
                            <CardTitle className="text-xl">Resumen de Pago</CardTitle>
                            <CardDescription>Detalles de tu orden</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between font-semibold text-lg border-t pt-4">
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
                                disabled={estaVacio}
                                onClick={() => alert("Función 'Proceder al Pago' no implementada. Total: $" + totalPrecio.toFixed(2))}
                            >
                                Proceder al Pago
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {detalleEliminar && (
                <DeleteCarritoDialog
                    detalle={detalleEliminar}
                    onDelete={async (detalleId) => {
                        await eliminarProducto(detalleId)
                    }}
                    onClose={() => setDetalleEliminar(null)}
                />
            )}

            <ClearCartDialog
                open={openClearCart}
                onClose={() => setOpenClearCart(false)}
                onConfirm={async () => {
                    await limpiarCarrito()
                }}
            />
        </div>
    )
}