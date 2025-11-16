"use client";

import { useCallback, useState } from "react";
import { PaginationMeta, PaginationQueryDto, PaginatedResponse } from "@/types";

interface CrudService<T, CreateDto, UpdateDto> {
  getAll: (params?: PaginationQueryDto) => Promise<PaginatedResponse<T>>;
  create: (data: CreateDto) => Promise<T>;
  update: (id: number, data: UpdateDto) => Promise<T>;
  delete: (id: number) => Promise<void>;
}

// Add append to the type, but make it optional
type FetchParams = PaginationQueryDto & { append?: boolean };

export function useCrud<T, CreateDto, UpdateDto>(
  service: CrudService<T, CreateDto, UpdateDto>,
  entityName: string
) {
  const [items, setItems] = useState<T[]>([]);
  const [paginationMeta, setPaginationMeta] = useState<PaginationMeta>({
    totalItems: 0,
    itemCount: 0,
    itemsPerPage: 10,
    totalPages: 0,
    currentPage: 1,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastQuery, setLastQuery] = useState<FetchParams | undefined>();

  const fetchItems = useCallback(async (params?: FetchParams) => {
    setLoading(true);
    setError(null);
    setLastQuery(params);
    try {
      const response = await service.getAll(params);
      if (params?.append) {
        setItems((prevItems) => [...prevItems, ...response.data]);
      } else {
        setItems(response.data);
      }
      setPaginationMeta(response.meta);
    } catch (err) {
      setError(`Error al cargar ${entityName}`);
      console.error(`Error fetching ${entityName}:`, err);
    } finally {
      setLoading(false);
    }
  }, [service, entityName]);

  const createItem = async (data: CreateDto) => {
    setLoading(true);
    setError(null);
    try {
      await service.create(data);
      await fetchItems(lastQuery);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Error al crear ${entityName}`);
      console.error(`Error creating ${entityName}:`, err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateItem = async (id: number, data: UpdateDto) => {
    setLoading(true);
    setError(null);
    try {
      await service.update(id, data);
      await fetchItems(lastQuery);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Error al actualizar ${entityName}`);
      console.error(`Error updating ${entityName}:`, err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await service.delete(id);
      const isLastItemOnPage = paginationMeta.itemCount === 1 && paginationMeta.currentPage > 1;
      if (isLastItemOnPage) {
          const newPage = paginationMeta.currentPage - 1;
          const newQuery = { ...lastQuery, page: newPage };
          await fetchItems(newQuery);
      } else {
          await fetchItems(lastQuery);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : `Error al eliminar ${entityName}`);
      console.error(`Error deleting ${entityName}:`, err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  return {
    items,
    setItems, // Expose setItems
    paginationMeta,
    loading,
    error,
    fetchItems,
    createItem,
    updateItem,
    deleteItem,
    clearError,
  };
}
