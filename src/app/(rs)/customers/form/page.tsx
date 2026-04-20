import { getCustomers } from "@/lib/queries/getCustomer";
import { BackButton } from "@/components/BackButton";
import CustomerForm from "@/app/(rs)/customers/form/Customerform";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function generateMetaData({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const {customerId} = await searchParams

  if(!customerId) return {title : "New Customer"}

  return {title : `Edit Customer #${customerId}`}
}

export default async function CutomerFormPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  try {
    const isBetterAuth = await auth.api.getSession({
      headers : await headers()
    })
    if(isBetterAuth?.user.id) redirect("/tickets")

    const {getPermission} = getKindeServerSession()
    const managePermission = await getPermission("manager")
    const isManager = managePermission?.isGranted

    /* /customers/form/[id] */
    const { customerId } = await searchParams

    // Edit customer form
    if (customerId) {
      const customer = await getCustomers(customerId)

      if (!customer) {
        return (
          <>
            <h2 className="text-2xl mb-2">Customer ID #{customerId} Not Found.</h2>
            <BackButton title="Go Back" variant={"default"} />
          </>
        )
      }
      // For Displaying customer that we got
      return <CustomerForm key={customerId} isManager={isManager} customer={customer} />
    }else{
      return <CustomerForm key={"new"} isManager={isManager}/>
    }

  } catch (err) {
    if (err instanceof Error) {
      throw err
    }
  }
}