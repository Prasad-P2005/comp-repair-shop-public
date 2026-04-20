import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  basePath: process.env.BETTER_AUTH_BASE_URL,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: schema
  }),
  user: {
    modelName: "customers",
    fields: {
      name: "firstName"
    },
    additionalFields: {
      lastName: {
        type: "string",
        required: true
      },
      phone: {
        type: "string",
        required: true,
        unique: true
      },
      address1: {
        type: "string",
        required: true,
      },
      address2: {
        type: "string",
        required : false
      },
      city: {
        type: "string",
        required: true
      },
      state: {
        type: "string",
        required: true,
        length: 2
      },
      zip: {
        type: "string",
        required: true,
        length: 6
      },
      notes: {
        type: "string",
        required : false
      },
      active: {
        type: "boolean",
        defaultValue: true,
      }
    }

  },
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies()]
});