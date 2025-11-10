import type {Metadata} from "next";
import {AdminSidebar} from "@/components/layout/AdminSidebar/AdminSidebar";
import {SidebarProvider} from "@/components/ui/sidebar";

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
        <SidebarProvider>
            <AdminSidebar/>
            <main className="w-full">
                {children}
            </main>
        </SidebarProvider>
    );
}
