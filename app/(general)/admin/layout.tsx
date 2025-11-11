import {AdminSidebar} from "@/components/layout/AdminSidebar/AdminSidebar";
import {SidebarInset, SidebarTrigger} from "@/components/ui/sidebar";
import {Metadata} from "next";

export const metadata: Metadata = {
    title: "Administrador - Mercado Lite",
    description: "Una plataforma de comercio electrónico ligera y eficiente.",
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
                <div className="h-10 md:hidden"></div>
                <SidebarTrigger variant="secondary" className="fixed w-10 h-10 mt-2 ml-2 md:hidden"/>
                {children}
            </SidebarInset>
        </>
    );
}
