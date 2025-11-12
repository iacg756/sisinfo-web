"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { RegisterDto } from "@/types";

export default function RegisterPage() {
    const { register, loading, error, clearError } = useAuth();
    const [formData, setFormData] = useState<RegisterDto>({
        nombre: "",
        ci: "",
        email: "",
        telf: 0,
        direccion: "",
        password: "",
    });
    const [repeatPassword, setRepeatPassword] = useState("");
    const [passwordError, setPasswordError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.id === 'telf' ? parseInt(e.target.value) || 0 : e.target.value;
        setFormData({ ...formData, [e.target.id]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();
        setPasswordError(null);

        if (formData.password !== repeatPassword) {
            setPasswordError("Las contraseñas no coinciden.");
            return;
        }

        await register(formData);
    };

    return (
        <div className="flex items-center justify-center m-4">
            <div className="w-full max-w-md p-8 space-y-6 rounded-lg shadow-md">
                <div className="text-center">
                    <h1 className="text-3xl font-bold">Registrarse</h1>
                    <p className="text-gray-500">
                        Ingresa tus credenciales para registrarse.
                    </p>
                </div>

                {error && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {passwordError && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error de Validación</AlertTitle>
                        <AlertDescription>{passwordError}</AlertDescription>
                    </Alert>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <Label htmlFor="nombre">Nombre Completo</Label>
                        <Input id="nombre" placeholder="Juan Perez" type="text" value={formData.nombre} onChange={handleChange} disabled={loading} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ci">CI</Label>
                        <Input id="ci" placeholder="1234567" type="text" value={formData.ci} onChange={handleChange} disabled={loading} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" placeholder="email@example.com" type="email" value={formData.email} onChange={handleChange} disabled={loading} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="telf">Teléfono</Label>
                        <Input id="telf" placeholder="099123456" type="tel" value={formData.telf || ''} onChange={handleChange} disabled={loading} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="direccion">Dirección</Label>
                        <Input
                            id="direccion"
                            placeholder="Av. 18 de Julio 1234"
                            type="text"
                            value={formData.direccion}
                            onChange={handleChange}
                            disabled={loading}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Contraseña</Label>
                        <Input id="password" placeholder="********" type="password" value={formData.password} onChange={handleChange} disabled={loading} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="repeat-password">Repetir Contraseña</Label>
                        <Input id="repeat-password" placeholder="********" type="password" value={repeatPassword} onChange={(e) => setRepeatPassword(e.target.value)} disabled={loading} required />
                    </div>
                    <Button className="w-full" type="submit" disabled={loading}>
                        {loading ? "Registrando..." : "Registrarse"}
                    </Button>
                </form>
                <div className="mt-4 text-center text-sm">
                    ¿Ya tienes una cuenta?{" "}
                    <Link href="/login" className="underline">
                        Inicia Sesión
                    </Link>
                </div>
            </div>
        </div>
    );
}