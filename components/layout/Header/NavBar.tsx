"use client"

import * as React from "react"

import {NavigationMenu, NavigationMenuList,} from "@/components/ui/navigation-menu"
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar"
import {ModeToggle} from "@/components/layout/Header/ModeToggle";


export function NavBar() {

    return (
        <div className="border-b fixed w-full z-20 bg-background">
            <div className="flex h-16 items-center px-4 container mx-auto">
                <NavigationMenu>
                    <NavigationMenuList>
                        {/* Add your navigation links here if you have any */}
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
