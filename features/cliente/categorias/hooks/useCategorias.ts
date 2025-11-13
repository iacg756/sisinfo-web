"use client";

import { useState, useCallback } from "react";
import { Categoria } from "@/types";
import { categoriasService } from "../services/categorias.service";

const mockCategorias: Categoria[] = [
  { id: 1, nombre: "Electrónicos", descripcion: "Dispositivos y gadgets de última generación" },
  { id: 2, nombre: "Ropa y Moda", descripcion: "Las últimas tendencias en vestimenta" },
  { id: 3, nombre: "Hogar y Cocina", descripcion: "Todo lo que necesitas para tu hogar" },
  { id: 4, nombre: "Deportes", descripcion: "Artículos para mantenerte en forma" },
  { id: 5, nombre: "Libros", descripcion: "Historias para transportarte a otros mundos" },
  { id: 6, nombre: "Juguetes y Juegos", descripcion: "Diversión para todas las edades" },
  { id: 7, nombre: "Salud y Belleza", descripcion: "Productos para tu cuidado personal" },
  { id: 8, nombre: "Herramientas", descripcion: "Soluciones para tus proyectos de bricolaje" },
  { id: 9, nombre: "Mascotas", descripcion: "Todo para el bienestar de tus compañeros" },
  { id: 10, nombre: "Automotriz", descripcion: "Accesorios y repuestos para vehículos" },
  { id: 11, nombre: "Jardinería", descripcion: "Herramientas y plantas para tu jardín" },
  { id: 12, nombre: "Música", descripcion: "Instrumentos musicales y accesorios" },
  { id: 13, nombre: "Arte y Manualidades", descripcion: "Materiales para tus creaciones" },
  { id: 14, nombre: "Viajes", descripcion: "Accesorios y guías para tus aventuras" },
  { id: 15, nombre: "Oficina", descripcion: "Suministros y equipos para tu espacio de trabajo" },
];


export const useCategorias = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategorias = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // NOTE: Using mock data for demonstration purposes as requested by the user.
      // Simulating API call delay.
      await new Promise(resolve => setTimeout(resolve, 500));
      setCategorias(mockCategorias);

      // Original code that would fetch from a service:
      // const data = await categoriasService.getAllCategorias();
      // setCategorias(data);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar las categorías. Mostrando datos de ejemplo.");
      setCategorias(mockCategorias); // Fallback to mock data on error
    } finally {
      setLoading(false);
    }
  }, []);

  return { categorias, loading, error, fetchCategorias };
};
