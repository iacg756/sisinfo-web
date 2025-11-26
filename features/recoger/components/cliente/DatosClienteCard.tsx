"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Mail, Phone, MapPin, IdCard } from 'lucide-react';

interface UserData {
  nombre: string;
  email: string;
  ci?: string;
  telefono?: string;
}

interface DatosClienteCardProps {
  userData: UserData | null;
  isAuthenticated: boolean;
}

export function DatosClienteCard({ userData, isAuthenticated }: DatosClienteCardProps) {
  if (!isAuthenticated) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <User className="h-5 w-5" />
            Información del Cliente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4">
            <p className="text-muted-foreground">Debe iniciar sesión para ver su información</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!userData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            Información del Cliente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4">
            <p className="text-muted-foreground">Cargando información del cliente...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          Información del Cliente
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <User className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p>Nombre completo</p>
              <p className="text-sm text-muted-foreground">{userData.nombre}</p>
            </div>
          </div>

          {userData.ci && (
            <div className="flex items-start gap-3">
              <IdCard className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p>Carnet de Identidad</p>
                <p className="text-sm text-muted-foreground">{userData.ci}</p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <Mail className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p>Correo electrónico</p>
              <p className="text-sm text-muted-foreground break-all">{userData.email}</p>
            </div>
          </div>

          {userData.telefono && (
            <div className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p>Teléfono</p>
                <p className="text-sm text-muted-foreground">{userData.telefono}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}