import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";
import Knex from "knex";
import knexfile from "./knexfile.js";

// Load environment variables
const myEnv = dotenv.config({ path: ".env" });
dotenvExpand.expand(myEnv);

async function main() {
  const db = Knex(knexfile.development);
  
  try {
    console.log("🔹 Running migrations...");
    await db.migrate.latest();
    console.log("✅ Migrations completed successfully!");

    console.log("🔹 Running seeds...");
    await db.seed.run();
    console.log("✅ Seeds completed successfully!");
    
  } catch (err) {
    console.error("❌ Migration or seed failed:", err);
    process.exit(1);
  }
}

main();
