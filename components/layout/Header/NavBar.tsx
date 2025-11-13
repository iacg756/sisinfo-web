"use client"

import * as React from "react"
import {Bell, X} from "lucide-react"

import {NavigationMenu, NavigationMenuItem, NavigationMenuList,} from "@/components/ui/navigation-menu"
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar"
import {ModeToggle} from "@/components/layout/Header/ModeToggle"
import {Button} from "@/components/ui/button"
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover"
import {ScrollArea} from "@/components/ui/scroll-area"

import {useIsMobile} from "@/hooks/use-mobile"

export function NavBar() {
    const isMobile = useIsMobile()
    const [notifications, setNotifications] = React.useState([
        {id: 1, title: "Nueva orden", description: "Tienes una nueva orden pendiente"},
        {id: 2, title: "Producto agotado", description: "El producto X está agotado"},
    ])
    const hasPendingNotifications = notifications.length > 0

    const handleDeleteNotification = (id: number) => {
        setNotifications(prev => prev.filter(n => n.id !== id))
    }

    return (
        <div className="bg-background sticky top-0 z-50 flex w-full items-center border-b">
            <div className="flex h-16 items-center px-4 container mx-auto">
                <NavigationMenu viewport={isMobile}>
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            Mercado Lite
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
                <div className="ml-auto flex items-center space-x-4">
                    <ModeToggle/>

                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="ghost" size="icon" className="relative">
                                <Bell className="h-5 w-5"/>
                                {hasPendingNotifications && (
                                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"/>
                                )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 p-0" align="end">
                            <div className="flex items-center justify-between border-b px-4 py-3">
                                <h4 className="font-semibold">Notificaciones</h4>
                                {hasPendingNotifications && (
                                    <span className="text-xs text-muted-foreground">
                                        {notifications.length} nueva{notifications.length !== 1 ? 's' : ''}
                                    </span>
                                )}
                            </div>
                            <ScrollArea className="h-[300px]">
                                {notifications.length === 0 ? (
                                    <div
                                        className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                                        <Bell className="h-8 w-8 mb-2 opacity-50"/>
                                        <p className="text-sm">No hay notificaciones</p>
                                    </div>
                                ) : (
                                    <div className="divide-y">
                                        {notifications.map((notification) => (
                                            <div key={notification.id}
                                                 className="flex items-start gap-3 p-4 hover:bg-accent transition-colors">
                                                <div className="flex-1 space-y-1">
                                                    <p className="text-sm font-medium leading-none">
                                                        {notification.title}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {notification.description}
                                                    </p>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 shrink-0"
                                                    onClick={() => handleDeleteNotification(notification.id)}
                                                >
                                                    <X className="h-4 w-4"/>
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </ScrollArea>
                        </PopoverContent>
                    </Popover>

                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png"/>
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </div>
    )
}
