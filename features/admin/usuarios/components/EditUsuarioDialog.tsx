"use client";

import React, {useEffect, useState} from "react";
import {Rol, UpdateUsuarioDto, Usuario} from "@/types";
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

interface EditUsuarioDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    usuario: Usuario | null;
    loading: boolean;
    roles: Rol[];
    handleUpdate: (id: number, data: UpdateUsuarioDto) => Promise<void>;
}

export function EditUsuarioDialog({open, onOpenChange, usuario, loading, roles, handleUpdate}: EditUsuarioDialogProps) {
    const [formData, setFormData] = useState<UpdateUsuarioDto>({});

    useEffect(() => {
        if (usuario) {
            setFormData({
                nombre: usuario.nombre,
                email: usuario.email,
                ci: usuario.ci,
                telefono: usuario.telefono,
                direccion: usuario.direccion,
                rolId: usuario.rol.id,
            });
        }
    }, [usuario]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {id, value} = e.target;
        setFormData(prev => ({...prev, [id]: value}));
    };

    const handleRoleChange = (value: string) => {
        setFormData(prev => ({...prev, rolId: parseInt(value)}));
    };

    const onUpdate = async () => {
        if (usuario) {
            await handleUpdate(usuario.id, formData);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Editar Usuario</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="nombre" className="text-right">Nombre</Label>
                        <Input id="nombre" value={formData.nombre || ''} onChange={handleChange} className="col-span-3"
                               disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">Email</Label>
                        <Input id="email" value={formData.email || ''} onChange={handleChange} className="col-span-3"
                               disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="ci" className="text-right">CI</Label>
                        <Input id="ci" value={formData.ci || ''} onChange={handleChange} className="col-span-3"
                               disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="telefono" className="text-right">Teléfono</Label>
                        <Input id="telefono" value={formData.telefono || ''} onChange={handleChange}
                               className="col-span-3" disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="direccion" className="text-right">Dirección</Label>
                        <Input id="direccion" value={formData.direccion || ''} onChange={handleChange}
                               className="col-span-3" disabled={loading}/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="rolId" className="text-right">Rol</Label>
                        <Select
                            value={formData.rolId?.toString()}
                            onValueChange={handleRoleChange}
                            disabled={loading}
                        >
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
                    <Button onClick={onUpdate} disabled={loading}>
                        {loading ? "Actualizando..." : "Actualizar"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
