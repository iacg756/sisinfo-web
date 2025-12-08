"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Calificacion } from "@/types/calificacion.type";
import { useCalificacionesAdmin } from "@/features/pedidos/hooks/useCalificacionesAdmin";
import { getColumns } from "@/features/pedidos/components/admin/CalificacionesTable/CalificacionesTableColumns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Star } from "lucide-react";
import { DataTable } from "@/components/shared/DataTable/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import { DataTableServerFacetedFilter } from "@/components/shared/DataTable/DataTableServerFacetedFilter";

export default function CalificacionesManagementPage() {
    const {
        calificaciones,
        paginationMeta,
        loading,
        error,
        fetchCalificaciones,
    } = useCalificacionesAdmin();

    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [puntajeFilter, setPuntajeFilter] = useState<string[]>([]);

    useEffect(() => {
        const filters: Record<string, string[]> = {};
        if (puntajeFilter.length > 0) {
            filters.puntaje = puntajeFilter;
        }

        fetchCalificaciones({
            page: currentPage,
            limit: pageSize,
            search: debouncedSearchTerm,
            filter: Object.keys(filters).length > 0 ? filters : undefined,
        });
    }, [debouncedSearchTerm, currentPage, pageSize, puntajeFilter, fetchCalificaciones]);

    const handlePageChange = (page: number) => setCurrentPage(page);

    const handlePageSizeChange = (size: number) => {
        setPageSize(size);
        setCurrentPage(1);
    };

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    const columns = useMemo(() => getColumns(), []);

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Calificaciones</h2>
                    <p className="text-muted-foreground">
                        Revisa y administra las calificaciones de los pedidos.
                    </p>
                </div>
            </div>

            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            <DataTable
                columns={columns}
                data={calificaciones}
                paginationMeta={paginationMeta}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onSearchChange={handleSearchChange}
                searchTerm={searchTerm}
                searchPlaceholder="Buscar por comentario..."
                isFiltered={puntajeFilter.length > 0}
                onClearFilters={() => setPuntajeFilter([])}
                hasCreateButton={false}
                toolbarContent={
                    <div className="flex gap-2">
                        <DataTableServerFacetedFilter
                            title="Puntaje"
                            options={[
                                { label: "5 Estrellas", value: "5", icon: Star },
                                { label: "4 Estrellas", value: "4", icon: Star },
                                { label: "3 Estrellas", value: "3", icon: Star },
                                { label: "2 Estrellas", value: "2", icon: Star },
                                { label: "1 Estrella", value: "1", icon: Star },
                            ]}
                            selectedValues={puntajeFilter}
                            onValueChange={setPuntajeFilter}
                        />
                    </div>
                }
            />

        </div>
    );
}
