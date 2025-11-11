import type {Metadata} from "next";
import {AdminSidebar} from "@/components/layout/AdminSidebar/AdminSidebar";
import {SidebarInset, SidebarTrigger} from "@/components/ui/sidebar";

export const metadata: Metadata = {
    title: "Administrador - Mercado Lite",
    description: "Seccion de adminstrador.",
};

export default function AdminLayout({
                                        children,
                                    }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <AdminSidebar/>
            <SidebarInset>
                <SidebarTrigger className="w-10 h-10 mt-2 ml-2 bg-background fixed"/>
                <div className="h-5"></div>
                {children}
            </SidebarInset>
        </>
    );
}
