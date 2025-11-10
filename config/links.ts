import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    Gift,
    Settings,
    PlusCircle,
    Boxes
} from "lucide-react";

export const navLinks = [
    {
        href: "/admin",
        label: "Dashboard",
        icon: LayoutDashboard,
    },
    {
        href: "/admin/usuarios",
        label: "Usuarios",
        icon: Users,
    },
    {
        href: "/admin/categorias",
        label: "Categorias",
        icon: Boxes,
    },
    {
        href: "/admin/productos",
        label: "Productos",
        icon: ShoppingBag,
    },
    {
        href: "/admin/cupones",
        label: "Cupones",
        icon: Gift,
    },
    {
        href: "/admin/configuracion",
        label: "Configuracion",
        icon: Settings,
    },
];
