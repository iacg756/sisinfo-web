import {Boxes, LayoutDashboard, Users, Warehouse, Truck, Package, Logs, HandCoins} from "lucide-react";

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
    {
        href: "/admin/orden-compra",
        label: "Ordenes de Compra",
        icon: Logs,
    },
    {
        href: "/admin/ventas-pos",
        label: "Ventas POS",
        icon: HandCoins,
    },
];
