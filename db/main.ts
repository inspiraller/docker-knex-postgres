import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
import Knex from 'knex';
import knexfile from './knexfile.js';

// Load environment variables
const myEnv = dotenv.config({ path: '.env' });
dotenvExpand.expand(myEnv);

// Define a function for cleanup and successful exit
const close = async (db: Knex.Knex<any, unknown[]>, code: number) => {
  // 1. Cleanly close the connection
  try {
    console.log('Try close');
    await db.destroy();
    console.log('✨ Database connection closed.');
  } catch (destroyErr) {
    console.warn(
      '⚠️ Failed to gracefully close DB connection:',
      destroyErr.message,
    );
  }

  // 2. Explicitly exit the process
  console.log(`Script exiting with code ${code}.`);
  process.exit(code);
};

async function main() {
  const db = Knex(knexfile.development);

  try {
    console.log('🔹 Running migrations...');
    await db.migrate.latest();
    console.log('✅ Migrations completed successfully!');

    console.log('🔹 Running seeds...');
    await db.seed.run();
    console.log('✅ Seeds completed successfully!');

    // 🏆 Await the cleanup and successful exit function
    await close(db, 0); // Exit code 0 for success
  } catch (err) {
    console.error('❌ Migration or seed failed:', err);

    // 🛑 Exit with failure code
    await close(db, 1); // Exit code 1 for failure
  }
}

main(); // No need for an external .catch() if the internal catch handles exit
