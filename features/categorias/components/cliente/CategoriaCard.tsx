"use client";

import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Categoria } from "@/types";

interface CategoriaCardProps {
  categoria: Categoria;
  onSelect: (categoria: Categoria) => void;
}

export const CategoriaCard: React.FC<CategoriaCardProps> = ({ categoria, onSelect }) => {
  return (
    <Card className="flex flex-col items-center justify-between overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex-shrink-0">
      <CardContent className="p-1 flex flex-col items-center">
        <h3 className="text-sm font-semibold text-center">{categoria.nombre}</h3>
      </CardContent>
      <CardFooter className="w-full flex justify-center pb-1">
        <Button onClick={() => onSelect(categoria)} variant="outline" size="sm">
          Ver productos
        </Button>
      </CardFooter>
    </Card>
  );
};
