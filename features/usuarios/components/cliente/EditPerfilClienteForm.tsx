"use client";

import React, { useEffect, useState } from "react";
import { Usuario, UpdatePerfilClienteDto } from "@/types";

import { FormInput } from "@/components/shared/Form/FormInput";
import { ImageUploadField } from "@/components/shared/Form/ImageUploadField";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { isAxiosError } from "axios";

interface EditPerfilClienteFormProps {
  usuario: Usuario;
  onSuccess?: () => void;
  onSubmit: (data: UpdatePerfilClienteDto) => Promise<void>;
}

export function EditPerfilClienteForm({ usuario, onSuccess, onSubmit }: EditPerfilClienteFormProps) {
  const [formData, setFormData] = useState({
    ci: usuario?.ci ?? "",
    nombre: usuario?.nombre ?? "",
    email: usuario?.email ?? "",
    telefono: usuario?.telefono ?? "",
    direccion: usuario?.direccion ?? "",
    foto_url: usuario?.foto_url ?? "",
    password: "",
    repeatPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Reset form when usuario changes
  useEffect(() => {
    if (usuario) {
      setFormData({
        ci: usuario.ci ?? "",
        nombre: usuario.nombre ?? "",
        email: usuario.email ?? "",
        telefono: usuario.telefono ?? "",
        direccion: usuario.direccion ?? "",
        foto_url: usuario.foto_url ?? "",
        password: "",
        repeatPassword: "",
      });
      setError(null);
      setSuccess(false);
    }
  }, [usuario]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    setError(null);
    setSuccess(false);
  };

  const handleImageUpload = (url: string) => {
    setFormData(prev => ({ ...prev, foto_url: url }));
    setError(null);
    setSuccess(false);
  };

  const validateForm = (): string | null => {
    if (!formData.ci.trim()) return "CI es requerido";
    if (!formData.nombre.trim()) return "Nombre es requerido";
    if (!formData.email.trim()) return "Email es requerido";
    if (!formData.email.includes("@")) return "Email inválido";
    if (!formData.telefono.trim()) return "Teléfono es requerido";
    if (!formData.direccion.trim()) return "Dirección es requerida";

    // Password validation
    if (formData.password || formData.repeatPassword) {
      if (formData.password !== formData.repeatPassword) {
        return "Las contraseñas no coinciden";
      }
      if (formData.password.length < 8) {
        return "La contraseña debe tener al menos 8 caracteres";
      }
    }

    return null;
  };

  const hasChanges = (): boolean => {
    return (
      formData.ci !== (usuario?.ci ?? "") ||
      formData.nombre !== (usuario?.nombre ?? "") ||
      formData.email !== (usuario?.email ?? "") ||
      formData.telefono !== (usuario?.telefono ?? "") ||
      formData.direccion !== (usuario?.direccion ?? "") ||
      formData.foto_url !== (usuario?.foto_url ?? "") ||
      formData.password.trim() !== ""
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    if (!hasChanges()) {
      setError("No hay cambios para rdar");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      if (!usuario) {
        setError("Usuario no cargado");
        return;
      }

      const dataToSubmit: UpdatePerfilClienteDto = {
        ci: formData.ci,
        nombre: formData.nombre,
        email: formData.email,
        telefono: formData.telefono,
        direccion: formData.direccion,
        foto_url: formData.foto_url,
      };

      // Only include password if it was changed
      if (formData.password.trim()) {
        dataToSubmit.password = formData.password;
      }

      await onSubmit(dataToSubmit);
      setSuccess(true);

      // Reset password fields after success
      setFormData(prev => ({
        ...prev,
        password: "",
        repeatPassword: "",
      }));

      // Call onSuccess callback if provided
      if (onSuccess) {
        onSuccess();
      }

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      if (isAxiosError(err) && err.response) {
        const message = Array.isArray(err.response.data?.message)
          ? err.response.data.message.join(", ")
          : err.response.data?.message || "Error al actualizar perfil";
        setError(message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error desconocido al actualizar perfil");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert variant="default" className="border-green-500 bg-green-50">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">Éxito</AlertTitle>
          <AlertDescription className="text-green-700">
            Perfil actualizado correctamente
          </AlertDescription>
        </Alert>
      )}

      <ImageUploadField
        id="foto_url"
        label="Foto de Perfil"
        value={formData.foto_url}
        onChange={handleImageUpload}
        disabled={loading}
        folder="mercado-lite/usuarios"
      />

      <FormInput
        id="ci"
        label="CI"
        value={formData.ci}
        onChange={handleChange}
        disabled={loading}
        required
      />

      <FormInput
        id="nombre"
        label="Nombre"
        value={formData.nombre}
        onChange={handleChange}
        disabled={loading}
        required
      />

      <FormInput
        id="email"
        label="Email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        disabled={loading}
        required
      />

      <FormInput
        id="telefono"
        label="Teléfono"
        value={formData.telefono}
        onChange={handleChange}
        disabled={loading}
        required
      />

      <FormInput
        id="direccion"
        label="Dirección"
        value={formData.direccion}
        onChange={handleChange}
        disabled={loading}
        required
      />

      <div className="border-t pt-6">
        <p className="text-sm text-muted-foreground mb-6">
          Dejar los campos de contraseña vacíos mantiene tu contraseña actual
        </p>

        <div className="space-y-6">
          <FormInput
            id="password"
            label="Nueva Contraseña"
            type="password"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
            placeholder="Dejar vacío para no cambiar"
          />

          <FormInput
            id="repeatPassword"
            label="Repetir Contraseña"
            type="password"
            value={formData.repeatPassword}
            onChange={handleChange}
            disabled={loading}
            placeholder="Confirmar nueva contraseña"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          type="submit"
          disabled={loading || !hasChanges()}
          className="flex-1"
        >
          {loading ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </div>
    </form>
  );
}
