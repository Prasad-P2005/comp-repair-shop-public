"use server"

import { headers } from "next/headers"
import { auth } from "../auth"
import { redirect } from "next/navigation"

export const logoutBetterAuth = async () => {
  await auth.api.signOut({
    headers : await headers()
  })

  redirect("/login")
}