import * as React from "react";
import {PanelLeftIcon} from "lucide-react";
import {SidebarMenuButton, SidebarMenuItem, useSidebar} from "@/components/ui/sidebar";

export function CustomSidebarTrigger() {
    const {toggleSidebar} = useSidebar()

    return (
        <SidebarMenuItem key="sidebar-trigger">
            <SidebarMenuButton onClick={toggleSidebar}>
                <PanelLeftIcon/>
                <span>Cerrar Barra Lateral</span>
            </SidebarMenuButton>
        </SidebarMenuItem>
    )
}