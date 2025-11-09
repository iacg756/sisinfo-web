"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {CreateUsuarioDto, UpdateUsuarioDto, Usuario} from "@/types";
import {useUsuarios} from "@/features/admin/usuarios/hooks/useUsuarios";
import {getColumns} from "@/features/admin/usuarios/components/UsuariosTable/UsuariosTableColumns";
import {UsuariosTable} from "@/features/admin/usuarios/components/UsuariosTable/UsuariosTable";
import {EditUsuarioDialog} from "@/features/admin/usuarios/components/EditUsuarioDialog";
import {DeleteUsuarioDialog} from "@/features/admin/usuarios/components/DeleteUsuarioDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";
import {useRoles} from "@/features/admin/usuarios/hooks/useRoles";
import {CreateUsuarioDialog} from "@/features/admin/usuarios/components/CreateUsuarioDialog";

export default function UsuariosManagementPage() {
    const {
        roles,
        loading: rolesLoading,
        error: rolesError,
        fetchRoles,
        clearError: clearRolesError,
    } = useRoles();

    const [filterOptions, setFilterOptions] = useState<{
        label: string
        value: string
        icon?: React.ComponentType<{ className?: string }>
    }[]>([]);

    const {
        usuarios,
        loading: usuariosLoading,
        error: usuariosError,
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

    useEffect(() => {
        fetchUsuarios();
    }, [fetchUsuarios]);

    useEffect(() => {
        fetchRoles();
    }, [fetchRoles]);

    useEffect(() => {
        if (roles.length > 0) {
            setFilterOptions(roles.map(role => ({label: role.nombre, value: role.id.toString()})));
        }
    }, [roles]);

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
        <div className="hidden h-full flex-1 flex-col space-y-8 p-8 md:flex">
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

            {usuariosLoading ? (
                <p>Cargando usuarios...</p>
            ) : (
                <UsuariosTable columns={columns} data={usuarios} filterOptions={filterOptions}
                               handleCreate={() => setIsCreateDialogOpen(true)}/>
            )}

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
