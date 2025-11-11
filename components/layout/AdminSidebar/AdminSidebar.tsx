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
import {navLinks} from "@/config/links";
import {usePathname} from "next/navigation";
import {CustomSidebarTrigger} from "@/components/layout/AdminSidebar/CustomSidebarTrigger";
import {Separator} from "@/components/ui/separator";

export function AdminSidebar() {
    const pathname = usePathname();

    return (
        <Sidebar collapsible="icon" className="top-(--header-height) h-[calc(100svh-var(--header-height))]!">
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel><strong>Administrador</strong></SidebarGroupLabel>
                    <SidebarGroupContent>
                        <CustomSidebarTrigger/>
                        <Separator className={"my-2"}/>
                        <SidebarMenu>
                            {navLinks.map((item) => (
                                <SidebarMenuItem key={item.label}>
                                    <SidebarMenuButton asChild isActive={pathname === item.href}>
                                        <a href={item.href}>
                                            <item.icon className="h-4 w-4"/>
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
