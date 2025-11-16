"use client";

import React from "react";
import { Categoria } from "@/types";
import { CategoriaCard } from "./CategoriaCard";

interface CategoriaListProps {
  categorias: Categoria[];
  onSelect: (categoria: Categoria) => void;
}

export const CategoriaList: React.FC<CategoriaListProps> = ({ categorias, onSelect }) => {
  return (
    <>
      {categorias.map((categoria) => (
        <CategoriaCard
          key={categoria.id}
          categoria={categoria}
          onSelect={onSelect}
        />
      ))}
    </>
  );
};
