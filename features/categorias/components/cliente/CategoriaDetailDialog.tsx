"use client";

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Categoria } from "@/types";

interface CategoriaDetailDialogProps {
  categoria: Categoria | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CategoriaDetailDialog: React.FC<CategoriaDetailDialogProps> = ({
  categoria,
  open,
  onOpenChange,
}) => {
  if (!categoria) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{categoria.nombre}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {categoria.imagen && (
            <img
              src={categoria.imagen}
              alt={categoria.nombre}
              className="rounded-lg w-full h-48 object-cover"
            />
          )}
          <p className="text-sm text-muted-foreground">
            {categoria.descripcion || "Sin descripción disponible."}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
