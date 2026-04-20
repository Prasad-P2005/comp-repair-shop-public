"use client"
import { HomeIcon, File, UserRound, LogOut, User } from "lucide-react"
import Link from "next/link"
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

import { Button } from "@/components/ui/button"
import { NavButton } from "@/components/NavButton"
import { ModeToggle } from "./Mode-toggle"
import { authClient } from "@/lib/auth-client"
import { useEffect, useState } from "react"
import { logoutBetterAuth } from "@/lib/actions/logout-better-auth"
import { getSession } from "@/lib/actions/get-better-auth-session"

export function Header() {

  const [isCustomer, setIsCustomer] = useState(false)
  useEffect(() => {
    const loadSession = async () => {
      try {
        const session = await getSession()

        if (session?.user) {
          setIsCustomer(!!session)
        }
      } catch (err) { }
    }

    loadSession()
  }, [])

  return (
    <header className="animate-slide bg-background h-12 p-2 border-b sticky top-0 z-0">

      <div className="flex h-8 items-center justify-between w-full">

        <div className="flex items-center gap-2">

          <NavButton href="/tickets" label="Home" icon={HomeIcon} />

          <Link href={"/tickets"} className="flex justify-center items-center gap-2 ml-0" title="Home">

            <h1 className="hidden sm:block text-xl font-bold m-0 mt-1">Computer Repair Shop</h1>

          </Link>

        </div>

        <div className="flex items-center">

          <NavButton href="/tickets" label="Tickets" icon={File} />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex gap-2 hover:rounded-full">
                <UserRound />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem asChild>
                <Link href="/customers">Search Customers</Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild disabled={isCustomer}>
                <Link href="/customers/form">New Customers</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ModeToggle />

          <Button
            variant={"ghost"}
            size={"icon"}
            aria-label="LogOut"
            title="LogOut"
            className="rounded-full"
            onClick={logoutBetterAuth}
            asChild
          >
            <LogoutLink postLogoutRedirectURL="/login">
              <LogOut />
            </LogoutLink>
          </Button>
        </div>

      </div>

    </header>
  )
}