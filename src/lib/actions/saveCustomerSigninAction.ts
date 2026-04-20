"use server";

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";


export async function signinAction(formData: FormData) {
    try {
        const response = await auth.api.signInEmail({
            body: {
                email: formData.get("email")?.toString() ?? "",
                password: formData.get("password")?.toString() ?? "",
                callbackURL: "/tickets"
            },
            headers: await headers()
        })

        if (!response?.user) return "Invalid email or password."

    } catch {
        return "Invalid email or password."
    }
    redirect("/tickets")
}