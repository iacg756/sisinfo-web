"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Categoria, CreateProductoDto, Producto, Proveedor, UpdateProductoDto } from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";
import { FormTextarea } from "@/components/shared/Form/FormTextarea";
import { FormSelect } from "@/components/shared/Form/FormSelect";
import { ImageUploadField } from "@/components/shared/Form/ImageUploadField";

type ProductoFormData = Omit<CreateProductoDto, 'categoriaId' | 'proveedorId' | 'precio' | 'stock' | 'umbral_minimo'> & {
    categoriaId: number | null;
    proveedorId: number | null;
    precio: string;
    stock: string;
    umbral_minimo: string;
    foto_url?: string;
};


const initialState: ProductoFormData = {
    codigo: "",
    nombre: "",
    descripcion: "",
    precio: "0",
    stock: "0",
    umbral_minimo: "0",
    estado_disponibilidad: "disponible",
    categoriaId: null,
    proveedorId: null,
    foto_url: "",
};

interface ProductoFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    onSubmit: (data: CreateProductoDto | UpdateProductoDto) => Promise<void>;
    initialData?: Producto | null;
    categorias: Categoria[];
    proveedores: Proveedor[];
}

export function ProductoFormDialog({
    open,
    onOpenChange,
    loading,
    onSubmit,
    initialData,
    categorias,
    proveedores,
}: ProductoFormDialogProps) {
    const [formData, setFormData] = useState<ProductoFormData>(initialState);

    const isEditMode = !!initialData;

    useEffect(() => {
        if (open) {
            if (isEditMode && initialData) {
                setFormData({
                    ...initialData,
                    descripcion: initialData.descripcion || "",
                    categoriaId: initialData.categoria.id,
                    proveedorId: initialData.proveedor.id,
                    precio: String(initialData.precio),
                    stock: String(initialData.stock),
                    umbral_minimo: String(initialData.umbral_minimo),
                    foto_url: initialData.foto_url || "",
                });
            } else {
                setFormData(initialState);
            }
        }
    }, [open, isEditMode, initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSelectChange = (id: keyof ProductoFormData, value: string) => {
        setFormData(prev => ({ ...prev, [id]: value as "disponible" | "agotado" }));
    };

    const handleNumericSelectChange = (id: keyof ProductoFormData, value: string) => {
        setFormData(prev => ({ ...prev, [id]: parseInt(value) }));
    };

    const handleImageUpload = (url: string) => {
        setFormData(prev => ({ ...prev, foto_url: url }));
    };

    const handleSubmit = async () => {
        if (formData.categoriaId && formData.proveedorId) {
            const dataToSubmit = {
                ...formData,
                precio: parseFloat(formData.precio),
                stock: parseInt(formData.stock),
                umbral_minimo: parseInt(formData.umbral_minimo),
                categoriaId: formData.categoriaId,
                proveedorId: formData.proveedorId,
            };
            await onSubmit(dataToSubmit);
        }
    };

    const categoriaOptions = useMemo(() =>
        categorias.map(c => ({ value: c.id.toString(), label: c.nombre })),
        [categorias]
    );

    const proveedorOptions = useMemo(() =>
        proveedores.map(p => ({ value: p.id.toString(), label: p.nombre })),
        [proveedores]
    );

    const disponibilidadOptions = [
        { value: "disponible", label: "Disponible" },
        { value: "agotado", label: "Agotado" },
    ];

    const isFormInvalid = () => {
        const { codigo, nombre, precio, categoriaId, proveedorId, stock, umbral_minimo } = formData;
        if (!codigo.trim() || !nombre.trim() || parseFloat(precio) <= 0 || !categoriaId || !proveedorId || parseInt(stock) < 0 || parseInt(umbral_minimo) < 0) {
            return true;
        }
        if (isEditMode) {
            return (
                codigo.trim() === initialData?.codigo &&
                nombre.trim() === initialData?.nombre &&
                (formData.descripcion || "").trim() === (initialData?.descripcion || "") &&
                parseFloat(precio) === Number(initialData?.precio) &&
                parseInt(stock) === initialData?.stock &&
                parseInt(umbral_minimo) === initialData?.umbral_minimo &&
                formData.estado_disponibilidad === initialData?.estado_disponibilidad &&
                categoriaId === initialData?.categoria.id &&
                proveedorId === initialData?.proveedor.id &&
                (formData.foto_url || "") === (initialData?.foto_url || "")
            );
        }
        return false;
    };

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isEditMode ? "Editar Producto" : "Crear Nuevo Producto"}
            onSubmit={handleSubmit}
            loading={loading}
            submitText={isEditMode ? "Actualizar" : "Crear Producto"}
            loadingText={isEditMode ? "Actualizando..." : "Creando..."}
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid()}
        >
            <ImageUploadField id="foto_url" label="Imagen" value={formData.foto_url} onChange={handleImageUpload} disabled={loading} folder="mercado-lite/productos" />
            <FormInput id="codigo" label="Código" value={formData.codigo} onChange={handleChange} placeholder="Ej. 111222333" disabled={loading} />
            <FormInput id="nombre" label="Nombre" value={formData.nombre} onChange={handleChange} placeholder="Ej. Laptop" disabled={loading} />
            <FormTextarea id="descripcion" label="Descripción" value={formData.descripcion} onChange={handleChange} placeholder="Ej. Laptop de alto rendimiento" disabled={loading} />
            <FormInput id="precio" label="Precio" type="number" value={formData.precio} onChange={handleChange} disabled={loading} />
            <FormSelect id="estado_disponibilidad" label="Disponibilidad" value={formData.estado_disponibilidad} onValueChange={(value) => handleSelectChange("estado_disponibilidad", value)} options={disponibilidadOptions} placeholder="Selecciona una opción" disabled={loading} />
            <FormSelect id="categoriaId" label="Categoría" value={formData.categoriaId?.toString()} onValueChange={(value) => handleNumericSelectChange("categoriaId", value)} options={categoriaOptions} placeholder="Selecciona una categoría" disabled={loading} />
            <FormSelect id="proveedorId" label="Proveedor" value={formData.proveedorId?.toString()} onValueChange={(value) => handleNumericSelectChange("proveedorId", value)} options={proveedorOptions} placeholder="Selecciona un proveedor" disabled={loading} />
            <FormInput id="stock" label={isEditMode ? "Stock" : "Stock Inicial"} type="number" value={formData.stock} onChange={handleChange} disabled={loading} />
            <FormInput id="umbral_minimo" label="Umbral Mínimo" type="number" value={formData.umbral_minimo} onChange={handleChange} disabled={loading} />
        </FormDialog>
    );
}
