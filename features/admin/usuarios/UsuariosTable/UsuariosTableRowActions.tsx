"use client"

import {Edit, MoreHorizontal, ShieldIcon, TrashIcon, UserIcon} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import {Button} from "@/components/ui/button";
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Usuario} from "@/lib/types";
import {Row} from "@tanstack/react-table";

const EditUserDialog = ({user}: { user: Usuario }) => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Edit className="mr-2 h-4 w-4"/>
                    Edit
                </DropdownMenuItem>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit user</DialogTitle>
                    <DialogDescription>
                        Make changes to the user information for {user.nombre}.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input id="name" defaultValue={user.nombre} className="col-span-3"/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">
                            Email
                        </Label>
                        <Input id="email" defaultValue={user.email} className="col-span-3"/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="ci" className="text-right">
                            CI
                        </Label>
                        <Input id="ci" defaultValue={user.ci} className="col-span-3"/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="telefono" className="text-right">
                            Phone
                        </Label>
                        <Input id="telefono" defaultValue={user.telefono} className="col-span-3"/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="direccion" className="text-right">
                            Address
                        </Label>
                        <Input id="direccion" defaultValue={user.direccion} className="col-span-3"/>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit">Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

const DeleteUserDialog = ({user}: { user: Usuario }) => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <TrashIcon className="mr-2 h-4 w-4"/>
                    Delete
                </DropdownMenuItem>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Are you sure you want to delete this user?</DialogTitle>
                    <DialogDescription>
                        This action cannot be undone. This will permanently delete this user account.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button variant="destructive">Delete</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

const AssignRoleDialog = ({user}: { user: Usuario }) => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <ShieldIcon className="mr-2 h-4 w-4"/>
                    Assign New Role
                </DropdownMenuItem>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Assign New Role</DialogTitle>
                    <DialogDescription>
                        Select a new role for {user.nombre}.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <Select>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a role"/>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="administrador">Administrator</SelectItem>
                            <SelectItem value="cliente">Client</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

interface DataTableRowActionsProps<TData> {
    row: Row<TData>
}

export function UsuariosTableRowActions<TData>({row}: DataTableRowActionsProps<TData>) {
    const user = row.original as Usuario;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-8 w-8 p-0">
                    <span className="sr-only">Open Menu</span>
                    <MoreHorizontal className="h-4 w-4"/>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem
                    onClick={() => navigator.clipboard.writeText(user.id.toString())}
                >
                    <UserIcon className="mr-2 h-4 w-4"/>
                    Copy User ID
                </DropdownMenuItem>
                <DropdownMenuSeparator/>
                <EditUserDialog user={user}/>
                <DeleteUserDialog user={user}/>
                <AssignRoleDialog user={user}/>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
