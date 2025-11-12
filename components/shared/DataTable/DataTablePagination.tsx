"use client"

import {Table} from "@tanstack/react-table";
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    ChevronsLeftIcon,
    ChevronsRightIcon,
} from "lucide-react";

import {Button} from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {PaginationMeta} from "@/types";

interface DataTablePaginationProps<TData> {
    table: Table<TData>;
    paginationMeta?: PaginationMeta;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
}

export function DataTablePagination<TData>({
                                               table,
                                               paginationMeta,
                                               onPageChange,
                                               onPageSizeChange,
                                           }: DataTablePaginationProps<TData>) {
    const isServerSide = !!paginationMeta && !!onPageChange && !!onPageSizeChange;

    const currentPage = isServerSide ? paginationMeta.currentPage : table.getState().pagination.pageIndex + 1;
    const totalPages = isServerSide ? paginationMeta.totalPages : table.getPageCount();
    const pageSize = isServerSide ? paginationMeta.itemsPerPage : table.getState().pagination.pageSize;
    const totalItems = isServerSide ? paginationMeta.totalItems : table.getFilteredRowModel().rows.length;

    const handlePageSizeChange = (value: string) => {
        const newPageSize = Number(value);
        if (isServerSide) {
            onPageSizeChange(newPageSize);
        } else {
            table.setPageSize(newPageSize);
        }
    };

    const handleFirstPage = () => {
        if (isServerSide) {
            onPageChange(1);
        } else {
            table.setPageIndex(0);
        }
    };

    const handlePreviousPage = () => {
        if (isServerSide) {
            onPageChange(currentPage - 1);
        } else {
            table.previousPage();
        }
    };

    const handleNextPage = () => {
        if (isServerSide) {
            onPageChange(currentPage + 1);
        } else {
            table.nextPage();
        }
    };

    const handleLastPage = () => {
        if (isServerSide) {
            onPageChange(totalPages);
        } else {
            table.setPageIndex(table.getPageCount() - 1);
        }
    };

    const canPreviousPage = isServerSide ? currentPage > 1 : table.getCanPreviousPage();
    const canNextPage = isServerSide ? currentPage < totalPages : table.getCanNextPage();

    return (
        <div className="flex items-center justify-between px-2">
            <div className="flex-1 text-sm text-muted-foreground">
                {table.getFilteredSelectedRowModel().rows.length} of{" "}
                {totalItems} fila(s) seleccionadas.
            </div>
            <div className="flex items-center space-x-6 lg:space-x-8">
                <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium">Filas por página</p>
                    <Select
                        value={`${pageSize}`}
                        onValueChange={handlePageSizeChange}
                    >
                        <SelectTrigger className="h-8 w-[70px]">
                            <SelectValue placeholder={pageSize}/>
                        </SelectTrigger>
                        <SelectContent side="bottom">
                            {[10, 20, 30, 40, 50].map((size) => (
                                <SelectItem key={size} value={`${size}`}>
                                    {size}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                    Página {currentPage} de{" "}
                    {totalPages}
                </div>
                <div className="flex items-center space-x-2">
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        onClick={handleFirstPage}
                        disabled={!canPreviousPage}
                    >
                        <span className="sr-only">Ir a la primera página</span>
                        <ChevronsLeftIcon className="h-4 w-4"/>
                    </Button>
                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={handlePreviousPage}
                        disabled={!canPreviousPage}
                    >
                        <span className="sr-only">Ir a la página anterior</span>
                        <ChevronLeftIcon className="h-4 w-4"/>
                    </Button>
                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={handleNextPage}
                        disabled={!canNextPage}
                    >
                        <span className="sr-only">Ir a la siguiente página</span>
                        <ChevronRightIcon className="h-4 w-4"/>
                    </Button>
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        onClick={handleLastPage}
                        disabled={!canNextPage}
                    >
                        <span className="sr-only">Ir a la última página</span>
                        <ChevronsRightIcon className="h-4 w-4"/>
                    </Button>
                </div>
            </div>
        </div>
    );
}
