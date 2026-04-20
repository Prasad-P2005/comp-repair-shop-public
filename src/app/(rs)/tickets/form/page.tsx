import { getCustomers } from "@/lib/queries/getCustomer";
import { gettickets } from "@/lib/queries/getTicket";
import { BackButton } from "@/components/BackButton";
import TicketForm from "@/app/(rs)/tickets/form/TicketForm";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

import { Users, init as KindeInit } from '@kinde/management-api-js'
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function generateMetaData({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const { customerId, ticketId } = await searchParams

  if (!customerId && !ticketId) return {
    title: "Missing Ticket ID or CustomerID"
  }

  if (customerId) return {
    title: `New Ticket Id for Customer #${customerId}`
  }

  if (ticketId) return {
    title: `Edit Ticket #${ticketId}`
  }
}

export default async function TicketFormPage({ searchParams }: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  try {

    const { customerId, ticketId } = await searchParams

    if (!customerId && !ticketId) {
      return (
        <>
          <h2 className="text-2xl mb-2">TicketId & CustomerId Required To Load Ticket Form.</h2>
          <BackButton title="Go Back" variant={"default"} />
        </>
      )
    }

    const { getPermission, getUser } = getKindeServerSession()

    // Promise.all will help us to avoid awaiting for both getPermission and getUsers
    const [managePermission, user] = await Promise.all([
      getPermission("manager"),
      getUser(),
    ])

    const isManager = managePermission?.isGranted

    // New Ticket Form (If Only CustId New Ticket)
    if (customerId) {
      const customer = await getCustomers(customerId)
      const isBetterAuth = await auth.api.getSession({
        headers: await headers()
      })
      if (isBetterAuth?.user.id) redirect("/tickets")

      if (!customer) {
        return (
          <>
            <h2 className="text-2xl mb-2">Customer ID #{customerId} Not Found.</h2>
            <BackButton title="Go Back" variant={"default"} />
          </>
        )
      }

      if (!customer.active) {
        return (
          <>
            <h2 className="text-2xl mb-2">Customer ID #{customerId} Not Active.</h2>
            <BackButton title="Go Back" variant={"default"} />
          </>
        )
      }

      if (isManager) {

        KindeInit() // Initialize the kinde management API
        const { users } = await Users.getUsers()

        const techs = users ? users.map(user => ({ id: user.email?.toLowerCase()!, description: user.email! })) : []

        return <TicketForm customer={customer} techs={techs} isManager={isManager} />

      } else {
        return <TicketForm customer={customer} />
      }
    }

    if (ticketId) {
      const ticket = await gettickets(parseInt(ticketId))

      if (!ticket) {
        return (
          <>
            <h2 className="text-2xl mb-2">Ticket ID #{customerId} Not Found.</h2>
            <BackButton title="Go Back" variant={"default"} />
          </>
        )
      }

      const customer = await getCustomers(ticket.customerId)

      if (isManager) {

        KindeInit() // Initialize the kinde management API
        const { users } = await Users.getUsers()

        const techs = users ? users.map(user => ({ id: user.email!, description: user.email! })) : []

        return <TicketForm customer={customer} ticket={ticket} techs={techs} isManager={isManager} />

      } else {
        const isEditable = user?.email === ticket.tech

        return <TicketForm customer={customer} ticket={ticket} isEditable={isEditable} />
      }
    }
  }
  catch (err) {
    if (err instanceof Error) {
      throw err
    }
  }

}