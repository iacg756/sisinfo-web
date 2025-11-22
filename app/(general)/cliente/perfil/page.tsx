"use client";

import React, { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePerfilCliente } from "@/features/usuarios/hooks/usePerfilCliente";
import { EditPerfilClienteForm } from "@/features/usuarios/components/cliente/EditPerfilClienteForm";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function PerfilClientePage() {
  const { usuario, loading, error, updatePerfil } = usePerfilCliente();

  if (loading) {
    return (
      <div className="container mx-auto p-4">
        <Card>
          <CardHeader>
            <CardTitle>Mi Perfil</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-8">
              <p className="text-muted-foreground">Cargando perfil...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !usuario) {
    return (
      <div className="container mx-auto p-4">
        <Card>
          <CardHeader>
            <CardTitle>Mi Perfil</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {error || "No se pudo cargar el perfil. Por favor, intenta de nuevo."}
              </AlertDescription>
            </Alert>
            <div className="mt-6">
              <Link href="/cliente">
                <Button variant="outline" className="w-full">
                  Volver al inicio
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Editar Mi Perfil</CardTitle>
            </CardHeader>
            <CardContent>
              <EditPerfilClienteForm
                usuario={usuario}
                onSubmit={async (data) => {
                  await updatePerfil(data);
                }}
                onSuccess={() => { }}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader className="flex flex-col items-center">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarImage src={usuario.foto_url || `https://ui-avatars.com/api/?name=${usuario.nombre}&background=random`} />
                <AvatarFallback>{usuario.nombre.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle>Información de Perfil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="text-muted-foreground">CI</p>
                <p className="font-semibold">{usuario.ci}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Nombre Completo</p>
                <p className="font-semibold">{usuario.nombre}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Email</p>
                <p className="font-semibold">{usuario.email}</p>
              </div>
              {usuario.rol && (
                <div>
                  <p className="text-muted-foreground">Rol</p>
                  <p className="font-semibold">{usuario.rol.nombre}</p>
                </div>
              )}
              <div className="pt-4">
                <Link href="/cliente">
                  <Button variant="outline" className="w-full">
                    Volver al inicio
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
