import {NavBar} from "@/components/layout/Header/NavBar";

export default function GeneralLayout({
                                          children,
                                      }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <NavBar/>
            <div className="flex flex-1">
                {children}
            </div>
        </>
    );
}
