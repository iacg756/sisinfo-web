"use client";

import {useCallback, useState} from "react";
import {Rol} from "@/types";
import {rolesService} from "@/features/admin/usuarios/services/roles.service";

export function useRoles() {
    const [roles, setRoles] = useState<Rol[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchRoles = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await rolesService.getAllRoles();
            setRoles(data);
        } catch (err) {
            setError("Error al cargar los roles");
            console.error("Error fetching roles:", err);
        } finally {
            setLoading(false);
        }
    }, []);


    const clearError = () => {
        setError(null);
    }

    return {
        roles,
        loading,
        error,
        fetchRoles,
        clearError
    };
}
