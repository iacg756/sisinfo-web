"use client";

import React, {useMemo, useState} from "react";
import {Categoria, CreateProductoDto, Proveedor} from "@/types";
import {FormDialog} from "@/components/shared/Dialogs/FormDialog";
import {FormInput} from "@/components/shared/Form/FormInput";
import {FormTextarea} from "@/components/shared/Form/FormTextarea";
import {FormSelect} from "@/components/shared/Form/FormSelect";

interface CreateProductoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    categorias: Categoria[];
    proveedores: Proveedor[];
    loading: boolean;
    handleCreate: (data: CreateProductoDto) => Promise<void>;
}

export function CreateProductoDialog({
                                         open,
                                         onOpenChange,
                                         categorias,
                                         proveedores,
                                         loading,
                                         handleCreate
                                     }: CreateProductoDialogProps) {
    const [codigo, setCodigo] = useState("");
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("0");
    const [stock, setStock] = useState("0");
    const [umbral, setUmbral] = useState("0");
    const [disponibilidad, setDisponibilidad] = useState<"disponible" | "agotado">("disponible");
    const [categoriaId, setCategoriaId] = useState<number | null>(null);
    const [proveedorId, setProveedorId] = useState<number | null>(null);

    const categoriaOptions = useMemo(() =>
            categorias.map(c => ({value: c.id.toString(), label: c.nombre})),
        [categorias]
    );

    const proveedorOptions = useMemo(() =>
            proveedores.map(p => ({value: p.id.toString(), label: p.nombre})),
        [proveedores]
    );

    const disponibilidadOptions = [
        {value: "disponible", label: "Disponible"},
        {value: "agotado", label: "Agotado"},
    ];

    const onCreate = async () => {
        if (categoriaId && proveedorId) {
            await handleCreate({
                nombre,
                codigo,
                descripcion,
                precio: parseFloat(precio),
                estado_disponibilidad: disponibilidad,
                categoriaId,
                proveedorId,
                stock: parseInt(stock),
                umbral_minimo: parseInt(umbral),
            });
            setCodigo("");
            setNombre("");
            setDescripcion("");
            setPrecio("0");
            setStock("0");
            setUmbral("0");
            setDisponibilidad("disponible");
            setCategoriaId(null);
            setProveedorId(null);
        }
    };

    const isFormInvalid = !codigo.trim() || !nombre.trim() || parseFloat(precio) <= 0 || !categoriaId || !proveedorId || parseInt(stock) < 0 || parseInt(umbral) < 0;

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Crear Nuevo Producto"
            onSubmit={onCreate}
            loading={loading}
            submitText="Crear Producto"
            loadingText="Creando..."
            submitDisabled={isFormInvalid}
        >
            <FormInput
                id="codigo"
                label="Código"
                value={codigo}
                onChange={(e) => setCodigo(e.target.value)}
                placeholder="Ej. 111222333"
                disabled={loading}
            />
            <FormInput
                id="name"
                label="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Laptop"
                disabled={loading}
            />
            <FormTextarea
                id="description"
                label="Descripción"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Ej. Laptop de alto rendimiento"
                disabled={loading}
            />
            <FormInput
                id="price"
                label="Precio"
                type="number"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                disabled={loading}
            />
            <FormSelect
                id="disponibilidad"
                label="Disponibilidad"
                value={disponibilidad}
                onValueChange={(value) => setDisponibilidad(value as "disponible" | "agotado")}
                options={disponibilidadOptions}
                placeholder="Selecciona una opción"
                disabled={loading}
            />
            <FormSelect
                id="category"
                label="Categoría"
                value={categoriaId?.toString()}
                onValueChange={(value) => setCategoriaId(parseInt(value))}
                options={categoriaOptions}
                placeholder="Selecciona una categoría"
                disabled={loading}
            />
            <FormSelect
                id="proveedor"
                label="Proveedor"
                value={proveedorId?.toString()}
                onValueChange={(value) => setProveedorId(parseInt(value))}
                options={proveedorOptions}
                placeholder="Selecciona un proveedor"
                disabled={loading}
            />
            <FormInput
                id="stock"
                label="Stock Inicial"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                disabled={loading}
            />
            <FormInput
                id="umbral"
                label="Umbral Mínimo"
                type="number"
                value={umbral}
                onChange={(e) => setUmbral(e.target.value)}
                disabled={loading}
            />
        </FormDialog>
    );
}

