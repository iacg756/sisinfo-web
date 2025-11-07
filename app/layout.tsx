import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import {NavBar} from "@/components/shared/navbar";
import {ThemeProvider} from "@/components/shared/theme-provider";


const geistSans = Geist({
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
            <html lang="es" suppressHydrationWarning>
            <head/>
            <body className="overflow-hidden">
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                <NavBar/>
                <main className="absolute top-16 bottom-0 w-full overflow-y-auto z-0">
                    {children}
                </main>
            </ThemeProvider>
            </body>
            </html>
        </>
    )
}
