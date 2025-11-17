"use client";

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Categoria } from "@/types";
import Image from "next/image";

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
            <div className="relative w-full h-48">
              <Image
                src={categoria.imagen}
                alt={categoria.nombre}
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
              />
            </div>
          )}
          <p className="text-sm text-muted-foreground">
            {categoria.descripcion || "Sin descripción disponible."}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
