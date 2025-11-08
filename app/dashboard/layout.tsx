import type {Metadata} from "next";
import "../globals.css";
import {NavBar} from "@/components/layout/Header/NavBar";

export const metadata: Metadata = {
    title: "Dashboard - Mercado Lite",
    description: "Una plataforma de comercio electrónico ligera y eficiente.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <NavBar/>
            <main className="absolute top-16 bottom-0 w-full overflow-y-auto z-0">
                {children}
            </main>
        </>
    );
}
