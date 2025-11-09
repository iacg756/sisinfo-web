"use client";

import React, {useEffect, useState} from "react";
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
import {CreateUsuarioDto, Rol} from "@/types";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";

interface CreateUsuarioDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    loading: boolean;
    roles: Rol[];
    handleCreate: (data: CreateUsuarioDto) => Promise<void>;
}

const initialState: CreateUsuarioDto = {
    nombre: "",
    email: "",
    password: "",
    ci: "",
    telefono: "",
    direccion: "",
    rolId: 0
};

export function CreateUsuarioDialog({open, onOpenChange, loading, roles, handleCreate}: CreateUsuarioDialogProps) {
    const [formData, setFormData] = useState<CreateUsuarioDto>(initialState);

    useEffect(() => {
        if (!open) {
            setFormData(initialState);
        }
    }, [open]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {id, value} = e.target;
        setFormData(prev => ({...prev, [id]: value}));
    };

    const handleRoleChange = (value: string) => {
        setFormData(prev => ({...prev, rolId: parseInt(value)}));
    };

    const onCreate = async () => {
        if (formData.rolId === 0) {
            alert("Por favor, seleccione un rol.");
            return;
        }
        await handleCreate(formData);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Crear Nuevo Usuario</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="nombre" className="text-right">Nombre</Label>
                        <Input id="nombre" value={formData.nombre} onChange={handleChange} className="col-span-3"
                               disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">Email</Label>
                        <Input id="email" type="email" value={formData.email} onChange={handleChange}
                               className="col-span-3" disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="password" className="text-right">Contraseña</Label>
                        <Input id="password" type="password" value={formData.password} onChange={handleChange}
                               className="col-span-3" disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="ci" className="text-right">CI</Label>
                        <Input id="ci" value={formData.ci} onChange={handleChange} className="col-span-3"
                               disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="telefono" className="text-right">Teléfono</Label>
                        <Input id="telefono" value={formData.telefono} onChange={handleChange} className="col-span-3"
                               disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="direccion" className="text-right">Dirección</Label>
                        <Input id="direccion" value={formData.direccion} onChange={handleChange}
                               className="col-span-3" disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="rolId" className="text-right">Rol</Label>
                        <Select onValueChange={handleRoleChange} disabled={loading}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Seleccione un rol"/>
                            </SelectTrigger>
                            <SelectContent>
                                {roles.map(role => (
                                    <SelectItem key={role.id} value={role.id.toString()}>
                                        {role.nombre}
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
                    <Button onClick={onCreate} disabled={loading}>
                        {loading ? "Creando..." : "Crear Usuario"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
