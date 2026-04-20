import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { Button } from "@/components/ui/button";
import { withAuth } from "@kinde-oss/kinde-auth-nextjs/middleware";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import CustomerSignupForm from "./Betterlogin";
import { getSession } from "@/lib/actions/get-better-auth-session";


export default async function Login() {

  const { isAuthenticated } = getKindeServerSession();
  const isUserAuthenticated = await isAuthenticated();

  const isBetterAuthenticated = await getSession()

  if (isUserAuthenticated || isBetterAuthenticated) redirect("/tickets")
  else {
    return (
      <main className="h-dvh flex flex-col items-center gap-6 text-4xl p-4">
        <h1>Repair Shop</h1>
        <CustomerSignupForm />
        <Button asChild>
        <LoginLink>
          Shop SignIn
        </LoginLink>
        </Button>
      </main>
    )
  }
}