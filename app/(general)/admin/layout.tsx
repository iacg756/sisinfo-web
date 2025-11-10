import type {Metadata} from "next";
import {AdminSidebar} from "@/components/layout/AdminSidebar/AdminSidebar";
import {SidebarTrigger} from "@/components/ui/sidebar";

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
        <div className="flex h-full overflow-hidden w-full">
            <AdminSidebar/>
            <main className="flex-1 overflow-y-auto">
                <SidebarTrigger className="w-10 h-10 mt-4 ml-4"/>
                {children}
            </main>
        </div>
    );
}
