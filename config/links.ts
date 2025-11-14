import {Boxes, LayoutDashboard, Users, Warehouse, Truck, Package} from "lucide-react";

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
        href: "/admin/proveedores",
        label: "Proveedores",
        icon: Truck,
    },
    {
        href: "/admin/productos",
        label: "Productos",
        icon: Warehouse,
    },
    {
        href: "/admin/lotes",
        label: "Lotes",
        icon: Package,
    },
];
