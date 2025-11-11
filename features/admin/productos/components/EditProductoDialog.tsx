"use client";

import React, {useEffect, useState} from "react";
import {Categoria, Producto, UpdateProductoDto} from "@/types";
import {Button} from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Textarea} from "@/components/ui/textarea";

interface EditProductoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    producto: Producto | null;
    categorias: Categoria[];
    loading: boolean;
    handleUpdate: (id: number, data: UpdateProductoDto) => Promise<void>;
}

export function EditProductoDialog({
                                       open,
                                       onOpenChange,
                                       producto,
                                       categorias,
                                       loading,
                                       handleUpdate
                                   }: EditProductoDialogProps) {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState<string>("");
    const [precio, setPrecio] = useState(0);
    const [disponibilidad, setDisponibilidad] = useState("");
    const [categoria, setCategoria] = useState<string | null>(null);

    useEffect(() => {
        if (producto) {
            setNombre(producto.nombre);
            setDescripcion(producto.descripcion || "");
            setPrecio(producto.precio);
            setDisponibilidad(producto.estado_disponibilidad);
            setCategoria(producto.categoria.nombre);
        }
    }, [producto]);

    const onUpdate = async () => {
        if (producto && categoria) {
            await handleUpdate(producto.id, {
                nombre,
                descripcion,
                precio,
                estado_disponibilidad: disponibilidad,
                categoria
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Editar Producto</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="edit-name" className="text-right">
                            Nombre
                        </Label>
                        <Input
                            id="edit-name"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="edit-description" className="text-right">
                            Descripción
                        </Label>
                        <Textarea
                            id="edit-description"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="edit-price" className="text-right">
                            Precio
                        </Label>
                        <Input
                            id="edit-price"
                            type="number"
                            value={precio}
                            onChange={(e) => setPrecio(Number(e.target.value))}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="stock" className="text-right">
                            Disponibilidad
                        </Label>
                        <Select
                            value={disponibilidad?.toString()}
                            onValueChange={(value) => setDisponibilidad(value)}
                        >
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Selecciona una opción"/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="disponible">
                                    Disponible
                                </SelectItem>
                                <SelectItem value="agotado">
                                    Agotado
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="edit-category" className="text-right">
                            Categoría
                        </Label>
                        <Select
                            value={categoria?.toString()}
                            onValueChange={(value) => setCategoria(value)}
                        >
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Selecciona una categoría"/>
                            </SelectTrigger>
                            <SelectContent>
                                {categorias.map((categoria) => (
                                    <SelectItem key={categoria.id} value={categoria.nombre}>
                                        {categoria.nombre}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button onClick={onUpdate} disabled={loading}>
                        {loading ? "Actualizando..." : "Actualizar"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
