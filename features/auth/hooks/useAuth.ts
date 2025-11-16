"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {authService} from "@/features/auth/services/auth.service";
import {LoginDto, RegisterDto, Usuario} from "@/types";

interface ApiError {
    response?: {
        data?: {
            message?: string;
        };
    };
}

export function useAuth() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [user, setUser] = useState<Usuario>(null);
    const router = useRouter();

    const clearError = () => {
        setError(null);
    };

    const register = async (data: RegisterDto) => {
        setLoading(true);
        setError(null);
        try {
            await authService.register(data);
            router.push("/login?registration=success");
        } catch (err: unknown) {
            const apiError = err as ApiError;
            setError(apiError.response?.data?.message || "Ocurrió un error al registrarse.");
        } finally {
            setLoading(false);
        }
    };

    const login = async (data: LoginDto) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authService.login(data);
            setUser(response.user)
            if (response) {
                router.push("/admin");
            }
        } catch (err: unknown) {
            const apiError = err as ApiError;
            setError(apiError.response?.data?.message || "Email o contraseña incorrectos.");
        } finally {
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        error,
        clearError,
        register,
        login,
    };
}
