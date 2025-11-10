import {NavBar} from "@/components/layout/Header/NavBar";

export default function GeneralLayout({
                                          children,
                                      }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex flex-col h-screen">
            <NavBar/>
            <main className="flex-1 overflow-y-auto w-full">
                {children}
            </main>
        </div>
    );
}
