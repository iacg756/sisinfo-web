import { Boxes, LayoutDashboard, Users, Warehouse, Truck, Package, Logs, HandCoins, Motorbike, Ticket, RotateCcw, Star } from "lucide-react";
import { Role } from "@/types";

export const navLinks = [
    {
        href: "/admin",
        label: "Dashboard",
        icon: LayoutDashboard,
        allowedRoles: [Role.ADMIN],
    },
    {
        href: "/admin/usuarios",
        label: "Usuarios",
        icon: Users,
        allowedRoles: [Role.ADMIN],
    },
    {
        href: "/admin/categorias",
        label: "Categorias",
        icon: Boxes,
        allowedRoles: [Role.ADMIN, Role.ALMACEN],
    },
    {
        href: "/admin/proveedores",
        label: "Proveedores",
        icon: Truck,
        allowedRoles: [Role.ADMIN, Role.ALMACEN],
    },
    {
        href: "/admin/productos",
        label: "Productos",
        icon: Warehouse,
        allowedRoles: [Role.ADMIN, Role.ALMACEN],
    },
    {
        href: "/admin/lotes",
        label: "Lotes",
        icon: Package,
        allowedRoles: [Role.ADMIN, Role.ALMACEN],
    },
    {
        href: "/admin/orden-compra",
        label: "Ordenes de Compra",
        icon: Logs,
        allowedRoles: [Role.ADMIN, Role.ALMACEN],
    },
    {
        href: "/admin/reporte-proveedores",
        label: "Reporte Proveedores",
        icon: Logs,
        allowedRoles: [Role.ADMIN, Role.ALMACEN],
    },
    {
        href: "/admin/ventas-pos",
        label: "Ventas POS",
        icon: HandCoins,
        allowedRoles: [Role.ADMIN, Role.VENTAS],
    },
    {
        href: "/admin/cupones",
        label: "Cupones",
        icon: Ticket,
        allowedRoles: [Role.ADMIN, Role.VENTAS],
    },
    {
        href: "/admin/pedidos",
        label: "Pedidos",
        icon: Motorbike,
        allowedRoles: [Role.ADMIN, Role.VENTAS],
    },
    {
        href: "/admin/devoluciones",
        label: "Devoluciones",
        icon: RotateCcw,
        allowedRoles: [Role.ADMIN, Role.VENTAS],
    },
    {
        href: "/admin/calificaciones",
        label: "Calificaciones",
        icon: Star,
        allowedRoles: [Role.ADMIN, Role.VENTAS],
    },
];
