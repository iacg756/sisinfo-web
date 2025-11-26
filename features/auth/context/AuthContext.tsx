'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Usuario, LoginDto, RegisterDto, AuthUser } from '@/types';
import { authService } from '../services/auth.service';
import { useRouter } from 'next/navigation';

interface AuthContextType {
    user: AuthUser | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
    login: (data: LoginDto) => Promise<void>;
    register: (data: RegisterDto) => Promise<void>;
    logout: () => Promise<void>;
    updateUser: (user: AuthUser) => void;
    clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        const initializeAuth = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // Try to load from local storage first for immediate UI
                    const storedUser = localStorage.getItem('user');
                    if (storedUser) {
                        setUser(JSON.parse(storedUser));
                    }

                    // Then validate token and get fresh user data
                    const response = await authService.checkAuthStatus();
                    setUser(response.usuario);
                    localStorage.setItem('user', JSON.stringify(response.usuario));
                } catch (error) {
                    console.error("Failed to restore auth state", error);
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    setUser(null);
                }
            }
            setLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async (data: LoginDto) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authService.login(data);
            setUser(response.usuario);
            localStorage.setItem('user', JSON.stringify(response.usuario));
            router.push('/cliente');
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al iniciar sesión");
        } finally {
            setLoading(false);
        }
    };

    const register = async (data: RegisterDto) => {
        setLoading(true);
        setError(null);
        try {
            await authService.register(data);
            // Optionally login after register or redirect to login
            router.push('/login');
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al registrarse");
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            await authService.logout();
            setUser(null);
            localStorage.removeItem('user');
            router.push('/login');
        } catch (error) {
            console.error("Logout failed", error);
        } finally {
            setLoading(false);
        }
    };

    const updateUser = (updatedUser: AuthUser) => {
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
    };

    const clearError = () => setError(null);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, error, login, register, logout, updateUser, clearError }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
