"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface DeleteSelectedCarritoDialogProps {
    open: boolean
    onClose: () => void
    onConfirm: () => Promise<void> | void
    loading: boolean
    selectedCount: number
}

export function DeleteSelectedCarritoDialog({ open, onClose, onConfirm, loading, selectedCount }: DeleteSelectedCarritoDialogProps) {

    const handleConfirm = async () => {
        await onConfirm()
    }

    if (selectedCount === 0) return null;

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Eliminar Productos Seleccionados</DialogTitle>
                    <DialogDescription>
                        Esta acción eliminará los {selectedCount} productos seleccionados de tu carrito. ¿Estás seguro?
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button variant="destructive" onClick={handleConfirm} disabled={loading}>
                        {loading ? "Eliminando..." : `Sí, Eliminar (${selectedCount})`}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}