import { createSafeActionClient } from "next-safe-action";
import { z } from 'zod'
import { NeonDbError } from "@neondatabase/serverless";
import { DrizzleQueryError } from "drizzle-orm/errors";

export const actionClient = createSafeActionClient({
  defineMetadataSchema() {
    return z.object({
      actionName: z.string()
    })
  },
  handleServerError(e) {
    if (e.constructor.name === 'DrizzleQueryError') {
      const { code } = e.cause as NeonDbError

      if(code === "23505"){
        return "A record with this email or phone already exists."
      }
    }

    if (e.constructor.name === 'DrizzleQueryError') {
      return "Database Error : Your data did not save. Support will be notified."
    }

    return e.message;
  }
})