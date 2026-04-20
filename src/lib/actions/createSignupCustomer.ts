"use server"

import { eq } from "drizzle-orm"
import { flattenValidationErrors } from "next-safe-action"
import { headers } from "next/headers"

import { db } from '@/db'
import { customers } from "@/db/schema"
import { actionClient } from "@/lib/safe-action"
import { insertCustomerSchema, type insertCustomerSchemaType } from "@/zod-schemas/customer"
import { auth } from "@/lib/auth"
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server"

export const saveSignedUpCustomerAction = actionClient
  .metadata({ actionName: 'saveSignedUpCustomerAction' })
  .inputSchema(insertCustomerSchema, {
    handleValidationErrorsShape: async (ve) => flattenValidationErrors(ve).fieldErrors
  })
  .action(async ({
    parsedInput: customer
  }: { parsedInput: insertCustomerSchemaType }) => {

    // Check both auth systems — at least one must be active
    const [betterAuthSession, kindeAuth] = await Promise.all([
      auth.api.getSession({ headers: await headers() }),
      getKindeServerSession().isAuthenticated()
    ])

    const isKindeUser = kindeAuth
    const isBetterAuthUser = !!betterAuthSession?.user?.id

    if (!isKindeUser && !isBetterAuthUser) {
      throw new Error("Unauthorized")
    }

    // New Customer
    if (customer.id === '') {
      const result = await db.insert(customers).values({
        id: crypto.randomUUID(),
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phone: customer.phone,
        address1: customer.address1,
        ...(customer.address2?.trim() ? { address2: customer.address2 } : {}),
        city: customer.city,
        state: customer.state,
        zip: customer.zip,
        ...(customer.notes?.trim() ? { notes: customer.notes } : {})
      }).returning({ insertedId: customers.id })

      return { message: `Customer ID #${result[0].insertedId} created successfully.` }
    }

    // Update — Kinde staff can update any record.
    // Better Auth customers can only update their own profile.
    if (!isKindeUser && betterAuthSession!.user.id !== customer.id) {
      throw new Error("Forbidden: you can only update your own profile.")
    }

    const result = await db.update(customers)
      .set({
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phone: customer.phone,
        address1: customer.address1,
        address2: customer.address2?.trim() ?? null,
        city: customer.city,
        state: customer.state,
        zip: customer.zip,
        notes: customer.notes?.trim() ?? null,
        active: customer.active
      })
      .where(eq(customers.id, customer.id!))
      .returning({ updatedId: customers.id })

    return { message: `CustomerId #${result[0].updatedId} updated successfully.` }
  })
