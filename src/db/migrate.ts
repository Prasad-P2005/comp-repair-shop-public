import { migrate } from "drizzle-orm/neon-http/migrator";
import { db } from "./index";

const main = async () => {
  try {
    await migrate(db, {
      migrationsFolder: 'src/db/migrations'
    })
    console.log("Migrations Completed.")
  } catch (error) {
    console.error("Error During Migration", error)
    process.exit(1)
  }
}

main()