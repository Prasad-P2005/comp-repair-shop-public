import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { config } from 'dotenv'

if (process.env.NODE_ENV === "development") {
  config({ path: ".env.local" })
}

// connecting sql to neon 
const sql = neon(process.env.DATABASE_URL!);

//logger 
// const db = drizzle(sql, { logger : true });

// drizzle index file
export const db = drizzle({ client: sql });