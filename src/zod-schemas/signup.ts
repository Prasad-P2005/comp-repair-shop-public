import { z } from "zod"

export const signupCustomerSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),

  email: z.string().email(),
  password: z.string().min(6),

  phone: z.string().min(10),

  address1: z.string().min(1),
  address2: z.string().optional(),

  city: z.string().min(1),
  state: z.string().min(1),
  zip: z.string().min(4),
})

export type signupCustomerSchemaType =
  z.infer<typeof signupCustomerSchema>