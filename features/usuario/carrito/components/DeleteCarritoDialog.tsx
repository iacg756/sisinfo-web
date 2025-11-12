"use client";

import React from "react";
import { Detalle_Carrito } from "@/types";
import { ConfirmationDialog } from "@/components/shared/Dialogs/ConfirmationDialog";

interface DeleteCarritoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  detalle: Detalle_Carrito | null;
  loading: boolean;
  onDelete: () => Promise<void> | void;
}

export function DeleteCarritoDialog({ open, onOpenChange, detalle, loading, onDelete }: DeleteCarritoDialogProps) {

  if (!detalle) return null

  const description = (
      <>
          Esta acción no se puede deshacer. Esto eliminará permanentemente el producto{" "}
          <span className="font-bold">{detalle.producto.nombre}</span> de tu carrito.
      </>
  );

  return (
    <ConfirmationDialog
        open={open}
        onOpenChange={onOpenChange}
        title="¿Estás seguro?"
        description={description}
        onConfirm={onDelete}
        loading={loading}
        confirmText="Eliminar"
        loadingText="Eliminando..."
    />
  )
}
