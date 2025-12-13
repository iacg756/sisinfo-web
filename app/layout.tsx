import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/Header/ThemeProvider";
import { cn } from "@/lib/utils/cn";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";

import { AuthProvider } from "@/features/auth/context/AuthContext";
import { CarritoProvider } from "@/features/carrito/context/CarritoContext";

// ... existing imports

const geist = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Mercado Lite",
    description: "Una plataforma de comercio electrónico ligera y eficiente.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <html lang="es" suppressHydrationWarning className={cn(geist.variable, geistMono.variable)}>
                <head />
                <body className="[--header-height:calc(--spacing(16))]">
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="system"
                        enableSystem
                        disableTransitionOnChange
                    >
                        <AuthProvider>
                            <CarritoProvider>
                                <SidebarProvider className="flex flex-col">
                                    {children}
                                </SidebarProvider>
                            </CarritoProvider>
                        </AuthProvider>
                        <Toaster />
                    </ThemeProvider>
                </body>
            </html>
        </>
    )
}
