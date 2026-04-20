import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { customers } from "@/db/schema";
import z from "zod";

// db insert zod validation 
export const insertCustomerSchema = createInsertSchema(customers, {
  firstName: (schema) => schema.min(1, "First Name Is Required."),
  lastName: (schema) => schema.min(1, "Last Name Is Required."),
  address1: (schema) => schema.min(1, "Address Is Required."),
  city: (schema) => schema.min(1, "City Is Required."),
  state: (schema) => schema.length(2, "State Must Be Exactly 2 Character."),
  email: (schema) => schema.email("Invalid Email Address Format."),
  zip: (schema) => schema.regex(/^\d{6}$/, "Invalid Zip Code Use 6 digit numeric zip code."),
  phone: (schema) => schema.regex(/^\d{3}-\d{3}-\d{4}$/, "Invalid Phone Number Format. Use XXX-XXX-XXXX")
})

// db select zod validation
export const selectCustomerSchema = createSelectSchema(customers)

// types

export type insertCustomerSchemaType = z.infer<typeof insertCustomerSchema>;
export type CustomerIdType = z.infer<typeof customers.id>

export type selectCustomerSchemaType = z.infer<typeof selectCustomerSchema>;