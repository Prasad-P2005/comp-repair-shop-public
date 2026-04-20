"use server"

import { eq } from "drizzle-orm"
import { flattenValidationErrors } from "next-safe-action"
import { redirect } from "next/navigation"

import { db } from '@/db'
import { customers } from "@/db/schema"
import { actionClient } from "@/lib/safe-action"
import { insertCustomerSchema, type insertCustomerSchemaType } from "@/zod-schemas/customer"

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server"

export const saveCustomerAction = actionClient
  .metadata({ actionName: 'saveCustomerAction' })
  .inputSchema(insertCustomerSchema, {
    handleValidationErrorsShape: async (ve) => flattenValidationErrors(ve).fieldErrors
  })
  .action(async ({
    parsedInput: customer
  }: { parsedInput: insertCustomerSchemaType }) => {
    const { isAuthenticated } = getKindeServerSession()

    const isAuth = await isAuthenticated()

    if (!isAuth) redirect('/login')

    // New Customer
    if (customer.id === '') {
      const result = await db
        .insert(customers)
        .values({
          id: crypto.randomUUID(),
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
          phone: customer.phone,
          address1: customer.address1,
          address2: customer.address2?.trim() || null,
          city: customer.city,
          state: customer.state,
          zip: customer.zip,
          notes: customer.notes?.trim() || null,
        })
        .returning({ insertedId: customers.id })

      return { message: `Customer ID #${result[0].insertedId} created successfully.` }
    }

    // Existing Customer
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