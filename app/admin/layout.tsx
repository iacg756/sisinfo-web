import type {Metadata} from "next";
import "../globals.css";
import {NavBar} from "@/components/layout/Header/NavBar";

export const metadata: Metadata = {
    title: "Administrador - Mercado Lite",
    description: "Seccion de adminstrador.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <NavBar/>
            <main className="flex-1 overflow-y-auto w-full z-0">
                {children}
            </main>
        </>
    );
}
