"use client";

import React, {useState} from "react";
import {Categoria, CreateProductoDto} from "@/types";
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

interface CreateProductoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    categorias: Categoria[];
    loading: boolean;
    handleCreate: (data: CreateProductoDto) => Promise<void>;
}

export function CreateProductoDialog({
                                         open,
                                         onOpenChange,
                                         categorias,
                                         loading,
                                         handleCreate
                                     }: CreateProductoDialogProps) {
    const [codigo, setCodigo] = useState("");
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState(0);
    const [stock, setStock] = useState(0);
    const [umbral, setUmbral] = useState(0);
    const [disponibilidad, setDisponibilidad] = useState<"disponible" | "agotado">("disponible");
    const [categoriaId, setCategoriaId] = useState<number | null>(null);

    const onCreate = async () => {
        if (categoriaId) {
            await handleCreate({
                nombre,
                codigo,
                descripcion,
                precio,
                estado_disponibilidad: disponibilidad,
                categoriaId,
                stock,
                umbral_minimo: umbral,
            });
            setNombre("");
            setDescripcion("");
            setPrecio(0);
            setDisponibilidad("disponible");
            setCategoriaId(null);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Crear Nuevo Producto</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="codigo" className="text-right">
                            Codigo
                        </Label>
                        <Input
                            id="codigo"
                            value={codigo}
                            onChange={(e) => setCodigo(e.target.value)}
                            className="col-span-3"
                            placeholder="Ej. 882949122"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Nombre
                        </Label>
                        <Input
                            id="name"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="col-span-3"
                            placeholder="Ej. Laptop"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="description" className="text-right">
                            Descripción
                        </Label>
                        <Textarea
                            id="description"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="col-span-3"
                            placeholder="Ej. Laptop de alto rendimiento"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="price" className="text-right">
                            Precio
                        </Label>
                        <Input
                            id="price"
                            type="number"
                            value={precio}
                            onChange={(e) => setPrecio(Number(e.target.value))}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="stock" className="text-right">
                            Disponibilidad
                        </Label>
                        <Select
                            onValueChange={(value: "agotado" | "disponible") => setDisponibilidad(value)}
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
                        <Label htmlFor="category" className="text-right">
                            Categoría
                        </Label>
                        <Select
                            onValueChange={(value) => setCategoriaId(parseInt(value))}
                        >
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Selecciona una categoría"/>
                            </SelectTrigger>
                            <SelectContent>
                                {categorias.map((categoria) => (
                                    <SelectItem key={categoria.id} value={categoria.id.toString()}>
                                        {categoria.nombre}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="stock" className="text-right">
                            Stock Inicial
                        </Label>
                        <Input
                            id="stock"
                            type="number"
                            value={stock}
                            onChange={(e) => setStock(Number(e.target.value))}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="umbral" className="text-right">
                            Umbral Mínimo
                        </Label>
                        <Input
                            id="umbral"
                            type="number"
                            value={umbral}
                            onChange={(e) => setUmbral(Number(e.target.value))}
                            className="col-span-3"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={onCreate} disabled={loading}>
                        {loading ? "Creando..." : "Crear Producto"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
