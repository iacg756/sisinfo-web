"use client";

import React, {useEffect, useState} from "react";
import {UpdateUsuarioDto, Usuario} from "@/types";
import {useUsuarios} from "@/features/admin/usuarios/hooks/useUsuarios";
import {getColumns} from "@/features/admin/usuarios/components/UsuariosTable/UsuariosTableColumns";
import {UsuariosTable} from "@/features/admin/usuarios/components/UsuariosTable/UsuariosTable";
import {EditUsuarioDialog} from "@/features/admin/usuarios/components/EditUsuarioDialog";
import {DeleteUsuarioDialog} from "@/features/admin/usuarios/components/DeleteUsuarioDialog";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircle} from "lucide-react";

export default function AccountManagement() {
    const {
        usuarios,
        loading,
        error,
        fetchUsuarios,
        updateUsuario,
        deleteUsuario,
        clearError,
    } = useUsuarios();

    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<Usuario | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [deletingUser, setDeletingUser] = useState<Usuario | null>(null);

    useEffect(() => {
        fetchUsuarios();
    }, [fetchUsuarios]);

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

    const handleEditClick = (user: Usuario) => {
        setEditingUser(user);
        setIsEditDialogOpen(true);
        clearError();
    };

    const handleOpenDeleteDialog = (user: Usuario) => {
        setDeletingUser(user);
        setIsDeleteDialogOpen(true);
        clearError();
    };

    const columns = getColumns(handleEditClick, handleOpenDeleteDialog);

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

            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4"/>
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {loading ? (
                <p>Cargando usuarios...</p>
            ) : (
                <UsuariosTable columns={columns} data={usuarios}/>
            )}

            <EditUsuarioDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                usuario={editingUser}
                loading={loading}
                handleUpdate={handleUpdate}
            />

            <DeleteUsuarioDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                usuario={deletingUser}
                loading={loading}
                handleDelete={handleDelete}
            />
        </div>
    );
}

