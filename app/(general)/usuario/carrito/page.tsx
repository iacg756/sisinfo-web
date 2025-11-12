"use client"

import { useState } from "react"
import { useCarrito } from "@/features/usuario/carrito/hooks/useCarrito"
import { CarritoTable } from "@/features/usuario/carrito/components/carritoTable/CarritoTable"
import { DeleteCarritoDialog } from "@/features/usuario/carrito/components/DeleteCarritoDialog"
import { ClearCartDialog } from "@/features/usuario/carrito/components/ClearCartDialog"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, DollarSign } from "lucide-react"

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

    // Estado para la eliminación de un solo producto (confirmación)
    const [detalleEliminar, setDetalleEliminar] = useState(null)
    // Estado para la confirmación de vaciado total
    const [openClearCart, setOpenClearCart] = useState(false)
    // Estado para mostrar qué detalle está actualizándose (para deshabilitar el selector)
    const [loadingDetailId, setLoadingDetailId] = useState<number | null>(null)

    // Manejador para actualizar la cantidad
    const handleUpdateQuantity = async (detalleId: number, newQuantity: number) => {
        setLoadingDetailId(detalleId)
        try {
            await actualizarCantidad(detalleId, newQuantity)
        } catch (e) {
            console.error(e)
            // Aquí podrías mostrar un toast o mensaje de error
        } finally {
            setLoadingDetailId(null)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin w-6 h-6 mr-2" />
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

            {/* Modificamos la grilla para que la tabla ocupe las 3 columnas disponibles */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Columna 1: Tabla de Productos - AHORA OCUPA 3 COLUMNAS EN LG */}
                {/* Esto hace que la tabla se estire al 100% del ancho del contenedor principal */}
                <div className="lg:col-span-3">
                    <CarritoTable
                        data={detallesCarrito}
                        onUpdateQuantity={handleUpdateQuantity}
                        onDelete={(detalle) => setDetalleEliminar(detalle)}
                        onClearCart={() => setOpenClearCart(true)} // Abrir diálogo de confirmación
                        estaVacio={estaVacio}
                        loadingDetailId={loadingDetailId}
                    />
                </div>

                {/* Columna 2: Resumen del Carrito - AHORA OCUPA 3 COLUMNAS EN LG */}
                {/* Lo movemos aquí para que aparezca debajo de la tabla en el mismo flujo, pero también use el ancho completo si es necesario. */}
                {/* Si deseas que el resumen ocupe solo 1/3 del ancho, y la tabla 2/3, debes mantener la configuración anterior (lg:col-span-2 y lg:col-span-1). */}
                {/* El usuario pide que la tabla use todo el ancho, lo que generalmente implica un diseño apilado en lugar de una barra lateral. */}
                <div className="lg:col-span-3">
                    <Card className="sticky top-4">
                        <CardHeader>
                            <CardTitle className="text-xl">Resumen de Pago</CardTitle>
                            <CardDescription>Detalles de tu orden</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Total a Pagar */}
                            <div className="flex items-center justify-between font-semibold text-lg border-t pt-4">
                                <span className="flex items-center">
                                    <DollarSign className="w-5 h-5 mr-2 text-primary" />
                                    Total a Pagar:
                                </span>
                                <span className="font-extrabold text-2xl text-primary font-mono">
                                    ${totalPrecio.toFixed(2)}
                                </span>
                            </div>

                            {/* Botón de Proceder al Pago */}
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

            {/* Diálogo de Confirmación para Eliminación de un Item */}
            {detalleEliminar && (
                <DeleteCarritoDialog
                    detalle={detalleEliminar}
                    onDelete={async (detalleId) => {
                        await eliminarProducto(detalleId)
                    }}
                    onClose={() => setDetalleEliminar(null)}
                />
            )}

            {/* Diálogo de Confirmación para Vaciar Todo el Carrito */}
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