"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {useDebounce} from "@/hooks/use-debounce";
import {CreateUsuarioDto, SortOrder, UpdateUsuarioDto, Usuario} from "@/types";
import {useUsuarios} from "@/features/admin/usuarios/hooks/useUsuarios";
import {getColumns} from "@/features/admin/usuarios/components/UsuariosTable/UsuariosTableColumns";
import {DeleteUsuarioDialog} from "@/features/admin/usuarios/components/DeleteUsuarioDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle, ShieldIcon} from "lucide-react";
import {useRoles} from "@/features/admin/usuarios/hooks/useRoles";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {DataTableServerFacetedFilter} from "@/components/shared/DataTable/DataTableServerFacetedFilter";
import {UsuarioFormDialog} from "@/features/admin/usuarios/components/UsuarioFormDialog";

export default function UsuariosManagementPage() {
    const {
        roles,
        fetchRoles,
    } = useRoles();

    const {
        usuarios,
        loading: usuariosLoading,
        error: usuariosError,
        paginationMeta,
        fetchUsuarios,
        createUsuario,
        updateUsuario,
        deleteUsuario,
        clearError: usuariosClearError,
    } = useUsuarios();

    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<Usuario | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingUser, setDeletingUser] = useState<Usuario | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [rolFilter, setRolFilter] = useState<string[]>([]);


    useEffect(() => {
        fetchRoles();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const filters: Record<string, string> = {};
        if (rolFilter.length > 0) {
            filters['rol.nombre'] = rolFilter.join(',');
        }

        fetchUsuarios({
            page: currentPage,
            limit: pageSize,
            search: debouncedSearchTerm,
            searchFields: ["nombre", "email", "ci"],
            sortField: "nombre",
            sortOrder: SortOrder.ASC,
            filter: Object.keys(filters).length > 0 ? filters : undefined,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm, currentPage, pageSize, rolFilter]);


    const handleFormSubmit = async (data: CreateUsuarioDto | UpdateUsuarioDto) => {
        if (editingUser) {
            await updateUsuario(editingUser.id, data as UpdateUsuarioDto);
        } else {
            await createUsuario(data as CreateUsuarioDto);
        }
        setIsFormDialogOpen(false);
        setEditingUser(null);
    };

    const handleDelete = async (id: number) => {
        await deleteUsuario(id);
        setIsDeleteDialogOpen(false);
        setDeletingUser(null);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handlePageSizeChange = (newPageSize: number) => {
        setPageSize(newPageSize);
        setCurrentPage(1);
    };

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
    }

    const handleEditClick = useCallback((user: Usuario) => {
        setEditingUser(user);
        setIsFormDialogOpen(true);
        usuariosClearError();
    }, [usuariosClearError]);

    const handleCreateClick = () => {
        setEditingUser(null);
        setIsFormDialogOpen(true);
    }

    const handleOpenDeleteDialog = useCallback((user: Usuario) => {
        setDeletingUser(user);
        setIsDeleteDialogOpen(true);
        usuariosClearError();
    }, [usuariosClearError]);

    const columns = useMemo(() => getColumns(handleEditClick, handleOpenDeleteDialog), [handleEditClick, handleOpenDeleteDialog]);

    return (
        <div className="flex-col space-y-8 p-4 sm:p-6 md:p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Gestión de Cuentas</h2>
                    <p className="text-muted-foreground">
                        Administra las cuentas de usuario de la aplicación desde este panel.
                    </p>
                </div>
            </div>

            {usuariosError && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{usuariosError}</AlertDescription>
                </Alert>
            )}

            <DataTable
                columns={columns}
                data={usuarios}
                paginationMeta={paginationMeta}
                handleCreate={handleCreateClick}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onSearchChange={handleSearchChange}
                searchTerm={searchTerm}
                createText="Crear Usuario"
                searchPlaceholder="Buscar por nombre, email o CI..."
                isFiltered={rolFilter.length > 0}
                onClearFilters={() => setRolFilter([])}
                toolbarContent={
                    <DataTableServerFacetedFilter
                        title="Rol"
                        options={roles.map(rol => ({
                            label: rol.nombre,
                            value: rol.nombre,
                            icon: ShieldIcon,
                        }))}
                        selectedValues={rolFilter}
                        onValueChange={setRolFilter}
                    />
                }
            />

            <UsuarioFormDialog
                open={isFormDialogOpen}
                onOpenChange={setIsFormDialogOpen}
                loading={usuariosLoading}
                roles={roles}
                onSubmit={handleFormSubmit}
                initialData={editingUser}
            />

            <DeleteUsuarioDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                usuario={deletingUser}
                loading={usuariosLoading}
                handleDelete={handleDelete}
            />
        </div>
    );
}
