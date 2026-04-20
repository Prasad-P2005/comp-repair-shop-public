"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { customers } from "@/db/schema";
import { eq, or } from "drizzle-orm";
import { z } from "zod";

const signupSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  phone: z.string().regex(/^\d{3}-\d{3}-\d{4}$/, "Phone must be XXX-XXX-XXXX"),
  address1: z.string().min(1, "Address is required"),
  address2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().length(2, "State must be 2 characters"),
  zip: z.string().regex(/^\d{6}$/, "Zip must be 6 digits"),
})

export async function signupAction(formData: FormData) {
  const raw = {
    firstName: formData.get("firstName")?.toString() ?? "",
    lastName:  formData.get("lastName")?.toString()  ?? "",
    email:     formData.get("email")?.toString()     ?? "",
    password:  formData.get("password")?.toString()  ?? "",
    phone:     formData.get("phone")?.toString()     ?? "",
    address1:  formData.get("address1")?.toString()  ?? "",
    address2:  formData.get("address2")?.toString()  ?? "",
    city:      formData.get("city")?.toString()      ?? "",
    state:     formData.get("state")?.toString()     ?? "",
    zip:       formData.get("zip")?.toString()       ?? "",
  }

  const parsed = signupSchema.safeParse(raw)
  if (!parsed.success) {
    const firstError = Object.values(parsed.error.flatten().fieldErrors)[0]?.[0]
    return firstError ?? "Invalid form data."
  }

  const { firstName, lastName, email, password, phone, address1, address2, city, state, zip } = parsed.data

  const existing = await db
    .select()
    .from(customers)
    .where(or(eq(customers.email, email), eq(customers.phone, phone)))

  if (existing.length) {
    return "A customer already exists with that email or phone number."
  }

  const response = await auth.api.signUpEmail({
    body: {
      name: firstName,
      email,
      password,
      lastName,
      phone,
      address1,
      address2: address2 ?? "",
      city,
      state,
      zip,
      notes: "",
    },
    headers: await headers()
  });

  if (response?.user) redirect("/tickets")
}