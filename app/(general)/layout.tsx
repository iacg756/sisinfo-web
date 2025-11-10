import type {Metadata} from "next";
import {NavBar} from "@/components/layout/Header/NavBar";

export default function GeneralLayout({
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
