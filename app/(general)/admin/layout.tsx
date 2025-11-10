import type {Metadata} from "next";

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
            {children}
        </>
    );
}
