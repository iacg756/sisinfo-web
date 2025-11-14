"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {useDebounce} from "@/hooks/use-debounce";
import {CreateUsuarioDto, SortOrder, UpdateUsuarioDto, Usuario} from "@/types";
import {useUsuarios} from "@/features/admin/usuarios/hooks/useUsuarios";
import {getColumns} from "@/features/admin/usuarios/components/UsuariosTable/UsuariosTableColumns";
import {EditUsuarioDialog} from "@/features/admin/usuarios/components/EditUsuarioDialog";
import {DeleteUsuarioDialog} from "@/features/admin/usuarios/components/DeleteUsuarioDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle, ShieldIcon} from "lucide-react";
import {useRoles} from "@/features/admin/usuarios/hooks/useRoles";
import {CreateUsuarioDialog} from "@/features/admin/usuarios/components/CreateUsuarioDialog";
import {DataTable} from "@/components/shared/DataTable/DataTable";
import {DataTableServerFacetedFilter} from "@/components/shared/DataTable/DataTableServerFacetedFilter";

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

    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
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


    const handleCreate = async (data: CreateUsuarioDto) => {
        await createUsuario(data);
        setIsCreateDialogOpen(false);
    };

    const handleUpdate = async (id: number, data: UpdateUsuarioDto) => {
        await updateUsuario(id, data);
        setIsEditDialogOpen(false);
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
        setIsEditDialogOpen(true);
        usuariosClearError();
    }, [usuariosClearError]);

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
                handleCreate={() => setIsCreateDialogOpen(true)}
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

            <CreateUsuarioDialog
                open={isCreateDialogOpen}
                onOpenChange={setIsCreateDialogOpen}
                loading={usuariosLoading}
                roles={roles}
                handleCreate={handleCreate}
            />

            <EditUsuarioDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                usuario={editingUser}
                loading={usuariosLoading}
                roles={roles}
                handleUpdate={handleUpdate}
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
