"use client"

import * as React from "react"

import {NavigationMenu, NavigationMenuItem, NavigationMenuList,} from "@/components/ui/navigation-menu"
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar"
import {ModeToggle} from "@/components/layout/Header/ModeToggle";

import {useIsMobile} from "@/hooks/use-mobile"

export function NavBar() {
    const isMobile = useIsMobile()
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
                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png"/>
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </div>
    )
}
