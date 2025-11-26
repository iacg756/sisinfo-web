"use client";

import { useState, useCallback, useEffect } from "react";
import { Usuario, UpdatePerfilClienteDto, ErrorResponse } from "@/types";
import { usuariosService } from "@/features/usuarios/services/usuarios.service";
import { isAxiosError } from "axios";
import { useAuth } from "@/features/auth/context/AuthContext";

export function usePerfilCliente() {
  const { user: authUser, isAuthenticated, updateUser, loading: authLoading } = useAuth();
  const auth = { updateUser }; // Wrapper to keep consistent usage below
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsuario = useCallback(async () => {
    if (authLoading) return;

    if (!isAuthenticated || !authUser?.id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await usuariosService.getProfile();
      console.log(data);
      setUsuario(data);
    } catch (err) {
      if (isAxiosError(err) && err.response) {
        const apiError = err.response.data as ErrorResponse;
        const errorMessage = Array.isArray(apiError.message)
          ? apiError.message.join(", ")
          : apiError.message;
        setError(errorMessage || "Error al cargar el perfil");
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error desconocido al cargar el perfil");
      }
      console.error("Error loading profile:", err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, authUser?.id, authLoading]);

  useEffect(() => {
    fetchUsuario();
  }, [fetchUsuario]);

  const updatePerfil = useCallback(
    async (data: UpdatePerfilClienteDto) => {
      if (!usuario) {
        setError("Usuario no cargado");
        return;
      }

      try {
        setUpdating(true);
        setError(null);
        const updatedUser = await usuariosService.updateProfile(data);
        setUsuario(updatedUser);
        // Transform Usuario to AuthUser format
        auth.updateUser({
          id: updatedUser.id,
          nombre: updatedUser.nombre,
          rol_id: updatedUser.rol.id,
          rol: updatedUser.rol.nombre,
          email: updatedUser.email,
          foto_url: updatedUser.foto_url,
          telefono: updatedUser.telefono,
          direccion: updatedUser.direccion,
        });
        return updatedUser;
      } catch (err) {
        if (isAxiosError(err) && err.response) {
          const apiError = err.response.data as ErrorResponse;
          const errorMessage = Array.isArray(apiError.message)
            ? apiError.message.join(", ")
            : apiError.message;
          setError(errorMessage || "Error al actualizar el perfil");
        } else if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Error desconocido al actualizar el perfil");
        }
        throw err;
      } finally {
        setUpdating(false);
      }
    },
    [usuario]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    usuario,
    loading,
    updating,
    error,
    fetchUsuario,
    updatePerfil,
    clearError,
  };
}
