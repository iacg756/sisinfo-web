"use client";

import {useCrud} from "@/hooks/use-crud";
import {Lote, CreateLoteDto, UpdateLoteDto} from "@/types";
import {lotesService} from "@/features/lotes/services/lotes.service";

export function useLotes() {
    const {
        items: lotes,
        paginationMeta,
        loading,
        error,
        fetchItems: fetchLotes,
        createItem: createLote,
        updateItem: updateLote,
        deleteItem: deleteLote,
        clearError,
    } = useCrud<Lote, CreateLoteDto, UpdateLoteDto>({
        getAll: lotesService.getAllLotes.bind(lotesService),
        create: lotesService.createLote.bind(lotesService),
        update: lotesService.updateLote.bind(lotesService),
        delete: lotesService.deleteLote.bind(lotesService),
    }, "lotes");

    return {
        lotes,
        paginationMeta,
        loading,
        error,
        fetchLotes,
        createLote,
        updateLote,
        deleteLote,
        clearError,
    };
}
