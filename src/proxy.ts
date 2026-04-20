import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { withAuth } from "@kinde-oss/kinde-auth-nextjs/middleware";

export async function proxy(request: NextRequest) {
    // Check Better Auth session
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (session) {
        return NextResponse.next();
    }

    // Fallback to Kinde auth
    const kindeResponse = await withAuth(request, {
        isReturnToCurrentPage: false,
        loginPage : "/login"
    });

    if (kindeResponse) {
        return kindeResponse;
    }

    // If neither authenticated
    return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|auth|favicon.ico|robots.txt|images|login|$).*)',
    ],
};