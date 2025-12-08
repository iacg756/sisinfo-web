"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Calificacion } from "@/types/calificacion.type";
import { useCalificacionesAdmin } from "@/features/pedidos/hooks/useCalificacionesAdmin";
import { getColumns } from "@/features/pedidos/components/admin/CalificacionesTable/CalificacionesTableColumns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Star } from "lucide-react";
import { DataTable } from "@/components/shared/DataTable/DataTable";
import { useDebounce } from "@/hooks/use-debounce";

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

    useEffect(() => {
        fetchCalificaciones({
            page: currentPage,
            limit: pageSize,
            search: debouncedSearchTerm,
        });
    }, [debouncedSearchTerm, currentPage, pageSize, fetchCalificaciones]);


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
                hasCreateButton={false}
            />

        </div>
    );
}
