"use client";

import React, { useEffect, useMemo, useState } from "react";
import {Categoria, Producto, Proveedor, UpdateProductoDto} from "@/types";
import { FormDialog } from "@/components/shared/Dialogs/FormDialog";
import { FormInput } from "@/components/shared/Form/FormInput";
import { FormTextarea } from "@/components/shared/Form/FormTextarea";
import { FormSelect } from "@/components/shared/Form/FormSelect";

interface EditProductoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    producto: Producto | null;
    categorias: Categoria[];
    proveedores: Proveedor[];
    loading: boolean;
    handleUpdate: (id: number, data: UpdateProductoDto) => Promise<void>;
}

export function EditProductoDialog({
    open,
    onOpenChange,
    producto,
    categorias,
    proveedores,
    loading,
    handleUpdate
}: EditProductoDialogProps) {
    const [codigo, setCodigo] = useState("");
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState<string>("");
    const [precio, setPrecio] = useState("0");
    const [stock, setStock] = useState("0");
    const [umbral, setUmbral] = useState("0");
    const [disponibilidad, setDisponibilidad] = useState<"disponible" | "agotado">("disponible");
    const [categoriaId, setCategoriaId] = useState<number | null>(null);
    const [proveedorId, setProveedorId] = useState<number | null>(null);

    const categoriaOptions = useMemo(() =>
        categorias.map(c => ({ value: c.id.toString(), label: c.nombre })),
        [categorias]
    );

    const proveedorOptions = useMemo(() =>
            proveedores.map(p => ({value: p.id.toString(), label: p.nombre})),
        [proveedores]
    );

    const disponibilidadOptions = [
        { value: "disponible", label: "Disponible" },
        { value: "agotado", label: "Agotado" },
    ];

    useEffect(() => {
        if (producto) {
            setCodigo(producto.codigo);
            setNombre(producto.nombre);
            setDescripcion(producto.descripcion || "");
            setPrecio(String(producto.precio));
            setStock(String(producto.stock));
            setUmbral(String(producto.umbral_minimo));
            setDisponibilidad(producto.estado_disponibilidad);
            setCategoriaId(producto.categoria.id);
            setProveedorId(producto.proveedor.id);
        }
    }, [producto]);

    const onUpdate = async () => {
        if (producto && categoriaId && proveedorId) {
            await handleUpdate(producto.id, {
                codigo,
                nombre,
                descripcion,
                precio: parseFloat(precio),
                estado_disponibilidad: disponibilidad,
                categoriaId,
                proveedorId,
                stock: parseInt(stock),
                umbral_minimo: parseInt(umbral),
            });
        }
    };

    const isFormInvalid = !codigo.trim() || !nombre.trim() || parseFloat(precio) <= 0 || !categoriaId || !proveedorId || parseInt(stock) < 0 || parseInt(umbral) < 0 || (
        codigo.trim() === producto?.codigo &&
        nombre.trim() === producto?.nombre &&
        descripcion.trim() === (producto?.descripcion || "") &&
        parseFloat(precio) === Number(producto?.precio) &&
        parseInt(stock) === producto?.stock &&
        parseInt(umbral) === producto?.umbral_minimo &&
        disponibilidad === producto?.estado_disponibilidad &&
        categoriaId === producto?.categoria.id &&
        proveedorId === producto?.proveedor.id
    );

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Editar Producto"
            onSubmit={onUpdate}
            loading={loading}
            submitText="Actualizar"
            loadingText="Actualizando..."
            onCancel={() => onOpenChange(false)}
            submitDisabled={isFormInvalid}
        >
            <FormInput
                id="codigo"
                label="Código"
                value={codigo}
                onChange={(e) => setCodigo(e.target.value)}
                placeholder="Ej. 882949122"
                disabled={loading}
            />
            <FormInput
                id="edit-name"
                label="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={loading}
            />
            <FormTextarea
                id="edit-description"
                label="Descripción"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                disabled={loading}
            />
            <FormInput
                id="edit-price"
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
                id="edit-category"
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
                label="Stock"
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

