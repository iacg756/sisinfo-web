"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface ClearCartDialogProps {
    open: boolean
    onClose: () => void
    onConfirm: () => Promise<void> | void
}

export function ClearCartDialog({ open, onClose, onConfirm }: ClearCartDialogProps) {
    const [loading, setLoading] = useState(false)

    const handleConfirm = async () => {
        setLoading(true)
        try {
            await onConfirm()
            onClose()
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Vaciar Carrito</DialogTitle>
                    <DialogDescription>
                        Esta acción eliminará todos los productos de tu carrito de compras. ¿Estás seguro?
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button variant="destructive" onClick={handleConfirm} disabled={loading}>
                        {loading ? "Vaciando..." : "Sí, Vaciar Carrito"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}