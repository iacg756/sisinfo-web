import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import Link from "next/link";

export default function RegisterPage() {
    return (
        <div className="flex items-center justify-center m-4">
            <div className="w-full max-w-md p-8 space-y-6 rounded-lg shadow-md">
                <div className="text-center">
                    <h1 className="text-3xl font-bold">Registrarse</h1>
                    <p className="text-gray-500">
                        Ingresa tus credenciales para registrarse.
                    </p>
                </div>
                <form className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="nombre">Nombre Completo</Label>
                        <Input id="nombre" placeholder="Juan Perez" type="text"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ci">CI</Label>
                        <Input id="ci" placeholder="1234567" type="text"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" placeholder="email@example.com" type="email"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="telefono">Teléfono</Label>
                        <Input id="telefono" placeholder="099123456" type="tel"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="direccion">Dirección</Label>
                        <Input
                            id="direccion"
                            placeholder="Av. 18 de Julio 1234"
                            type="text"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="contrasena">Contraseña</Label>
                        <Input id="contrasena" placeholder="********" type="password"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="repeat-password">Repetir Contraseña</Label>
                        <Input id="repeat-password" placeholder="********" type="password"/>
                    </div>
                    <Button className="w-full" type="submit">
                        Registrarse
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
