"use client"

import * as React from "react"
import { Bell, X, User, LogOut, Shield, ShoppingBag, Warehouse, Bike, History } from "lucide-react"

import { NavigationMenu, NavigationMenuItem, NavigationMenuList, } from "@/components/ui/navigation-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ModeToggle } from "@/components/layout/Header/ModeToggle"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"

import { useIsMobile } from "@/hooks/use-mobile"
import { useAlertas } from "@/features/alertas/hooks/useAlertas"
import { useAuth } from "@/features/auth/hooks/useAuth"

import { useCarrito } from "@/features/carrito/hooks/useCarrito";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { Role } from "@/types"

export function NavBar() {
    const isMobile = useIsMobile()
    const router = useRouter()
    const { alertas, fetchAlertas, deleteAlerta } = useAlertas()
    const { totalItems } = useCarrito();
    const { user, logout, isAuthenticated } = useAuth();
    const hasPendingNotifications = alertas.length > 0

    React.useEffect(() => {
        if (isAuthenticated && user?.id) {
            fetchAlertas(user.id)
        }
    }, [fetchAlertas, isAuthenticated, user?.id])

    const handleDeleteNotification = async (id: number) => {
        try {
            await deleteAlerta(id)
        } catch (error) {
            console.error('Error al eliminar alerta:', error)
        }
    }

    const handleLogout = async () => {
        await logout()
    }

    const handleProfileClick = () => {
        router.push('/cliente/perfil')
    }

    const handleHistoryClick = () => {
        router.push('/cliente/historial')
    }

    const avatarSrc = user?.foto_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.nombre || "")}&background=random`;

    return (
        <div className="bg-background sticky top-0 z-50 flex w-full items-center border-b">
            <div className="flex h-16 items-center px-4 container mx-auto">
                <NavigationMenu viewport={isMobile}>
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <Link href="/">Mercado Lite</Link>
                        </NavigationMenuItem>
                        {user?.rol === Role.ADMIN && (
                            <NavigationMenuItem className="ml-4">
                                <Link href="/admin">
                                    <Button variant="ghost" className="gap-2">
                                        <Shield className="h-4 w-4" />
                                        Admin
                                    </Button>
                                </Link>
                            </NavigationMenuItem>
                        )}
                        {user?.rol === Role.VENTAS && (
                            <NavigationMenuItem className="ml-4">
                                <Link href="/ventas/pos">
                                    <Button variant="ghost" className="gap-2">
                                        <ShoppingBag className="h-4 w-4" />
                                        Ventas POS
                                    </Button>
                                </Link>
                            </NavigationMenuItem>
                        )}
                        {user?.rol === Role.ALMACEN && (
                            <NavigationMenuItem className="ml-4">
                                <Link href="/admin/productos">
                                    <Button variant="ghost" className="gap-2">
                                        <Warehouse className="h-4 w-4" />
                                        Almacén
                                    </Button>
                                </Link>
                            </NavigationMenuItem>
                        )}
                        {user?.rol === Role.REPARTIDOR && (
                            <NavigationMenuItem className="ml-4">
                                <Link href="/repartidor/pedidos">
                                    <Button variant="ghost" className="gap-2">
                                        <Bike className="h-4 w-4" />
                                        Pedidos
                                    </Button>
                                </Link>
                            </NavigationMenuItem>
                        )}
                    </NavigationMenuList>
                </NavigationMenu>
                <div className="ml-auto flex items-center space-x-4">
                    <ModeToggle />

                    {isAuthenticated && (
                        <Link href="/cliente/pedidos" passHref>
                            <Button variant="ghost" size="icon" title="Mis Pedidos">
                                <Bike className="h-5 w-5" />
                            </Button>
                        </Link>
                    )}

                    {isAuthenticated && (
                        <Link href="/cliente/carrito" passHref>
                            <Button variant="ghost" size="icon" className="relative">
                                <ShoppingCart className="h-5 w-5" />
                                {totalItems > 0 && (
                                    <span
                                        className="absolute top-0 right-0 h-5 w-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                        {totalItems}
                                    </span>
                                )}
                            </Button>
                        </Link>
                    )}

                    {isAuthenticated && (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="ghost" size="icon" className="relative">
                                    <Bell className="h-5 w-5" />
                                    {hasPendingNotifications && (
                                        <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 p-0" align="end">
                                <div className="flex items-center justify-between border-b px-4 py-3">
                                    <h4 className="font-semibold">Notificaciones</h4>
                                    {hasPendingNotifications && (
                                        <span className="text-xs text-muted-foreground">
                                            {alertas.length} nueva{alertas.length !== 1 ? 's' : ''}
                                        </span>
                                    )}
                                </div>
                                <ScrollArea className="h-[300px]">
                                    {alertas.length === 0 ? (
                                        <div
                                            className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                                            <Bell className="h-8 w-8 mb-2 opacity-50" />
                                            <p className="text-sm">No hay notificaciones</p>
                                        </div>
                                    ) : (
                                        <div className="divide-y">
                                            {alertas.map((alerta) => (
                                                <div key={alerta.alerta_Id}
                                                    className="flex items-start gap-3 p-4 hover:bg-accent transition-colors">
                                                    <div className="flex-1 space-y-1">
                                                        <p className="text-sm font-medium leading-none">
                                                            {alerta.titulo}
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {alerta.descripcion}
                                                        </p>
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 shrink-0"
                                                        onClick={() => handleDeleteNotification(alerta.alerta_Id)}
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </ScrollArea>
                            </PopoverContent>
                        </Popover>
                    )}

                    {isAuthenticated ? (
                        <div className="flex items-center gap-2">
                            <div className="hidden md:flex flex-col items-end gap-1">
                                <span className="text-sm font-medium">{user?.nombre}</span>
                                <Badge variant="secondary" className="text-xs">{user?.rol}</Badge>
                            </div>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="ghost" size="icon" title="Menú de usuario">
                                        <Avatar>
                                            <AvatarImage src={avatarSrc} className="object-cover" />
                                            <AvatarFallback>{user?.nombre?.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-48 p-0" align="end">
                                    <div className="flex flex-col">
                                        <button
                                            onClick={handleHistoryClick}
                                            className="flex items-center gap-2 px-4 py-3 hover:bg-accent text-sm font-medium transition-colors border-b"
                                        >
                                            <History className="h-4 w-4" />
                                            Historial
                                        </button>
                                        <button
                                            onClick={handleProfileClick}
                                            className="flex items-center gap-2 px-4 py-3 hover:bg-accent text-sm font-medium transition-colors border-b"
                                        >
                                            <User className="h-4 w-4" />
                                            Mi Perfil
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center gap-2 px-4 py-3 hover:bg-accent text-sm font-medium transition-colors text-red-600 hover:text-red-700"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Cerrar Sesión
                                        </button>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </div>
                    ) : (
                        <Link href="/login">
                            <Button>Iniciar Sesión</Button>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}
