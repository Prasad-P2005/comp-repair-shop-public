import { db } from "@/db";
import { customers } from "@/db/schema";
import {
  insertCustomerSchema,
  type insertCustomerSchemaType,
} from "@/zod-schemas/customer";
import { eq } from "drizzle-orm";

export async function createCustomer(
  data: insertCustomerSchemaType
) {
  // validate input
  const validated = insertCustomerSchema.safeParse(data);

  if (!validated.success) {
    return {
      success: false,
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    // optional: prevent duplicate email manually (extra safety)
    const existingCustomer = await db
      .select()
      .from(customers)
      .where(eq(customers.email, validated.data.email))

    if (existingCustomer.length > 0) {
      return {
        success: false,
        errors: {
          email: ["Email already exists"],
        },
      };
    }

    // insert customer
    const [newCustomer] = await db
      .insert(customers)
      .values(validated.data)
      .returning();

    return {
      success: true,
      data: newCustomer,
    };
  } catch (error) {
    console.error("Create customer failed:", error);

    return {
      success: false,
      errors: {
        server: ["Something went wrong while creating customer"],
      },
    };
  }
}