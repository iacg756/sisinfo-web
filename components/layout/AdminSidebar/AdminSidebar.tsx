"use client";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem
} from "@/components/ui/sidebar";
import { navLinks } from "@/config/links";
import { usePathname } from "next/navigation";
import { CustomSidebarTrigger } from "@/components/layout/AdminSidebar/CustomSidebarTrigger";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useMemo } from "react";
import { Role } from "@/types";

export function AdminSidebar() {
    const pathname = usePathname();
    const { user } = useAuth();

    const filteredLinks = useMemo(() => {
        if (!user?.rol) return [];
        return navLinks.filter(link => link.allowedRoles.includes(user.rol as Role));
    }, [user?.rol]);

    const sidebarLabel = useMemo(() => {
        switch (user?.rol) {
            case 'Admin':
                return 'Administrador';
            case 'Ventas':
                return 'Ventas';
            case 'Almacen':
                return 'Almacén';
            default:
                return 'Panel';
        }
    }, [user?.rol]);

    return (
        <Sidebar collapsible="icon" className="top-(--header-height) h-[calc(100svh-var(--header-height))]!">
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel><strong>{sidebarLabel}</strong></SidebarGroupLabel>
                    <SidebarGroupContent>
                        <CustomSidebarTrigger />
                        <Separator className={"my-2"} />
                        <SidebarMenu>
                            {filteredLinks.map((item) => (
                                <SidebarMenuItem key={item.label}>
                                    <SidebarMenuButton asChild isActive={pathname === item.href}>
                                        <a href={item.href}>
                                            <item.icon className="h-4 w-4" />
                                            <span>{item.label}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}
