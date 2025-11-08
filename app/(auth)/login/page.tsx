import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import Link from "next/link";

export default function LoginPage() {
    return (
        <div className="flex items-center justify-center h-full">
            <div className="w-full max-w-md p-8 space-y-6 rounded-lg shadow-md">
                <div className="text-center">
                    <h1 className="text-3xl font-bold">Iniciar Sesion</h1>
                    <p className="text-gray-500">
                        Ingresa tus credenciales para iniciar sesion.
                    </p>
                </div>
                <form className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input type="email" id="email" placeholder="email@example.com"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Contraseña</Label>
                        <Input type="password" id="password" placeholder="********"/>
                    </div>
                    <Button type="submit" className="w-full">
                        Iniciar Sesion
                    </Button>
                </form>
                <div className="mt-4 text-center text-sm">
                    ¿No tienes una cuenta?{" "}
                    <Link href="/register" className="underline">
                        Registrate
                    </Link>
                </div>
            </div>
        </div>
    );
}
