
import { Pool } from 'pg';
import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';

const myEnv = dotenv.config({ path: '.env' });
dotenvExpand.expand(myEnv);

const {
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DB,
  POSTGRES_PORT,
  POSTGRES_HOST,
} = process.env;

if (
  !POSTGRES_USER ||
  !POSTGRES_PASSWORD ||
  !POSTGRES_DB ||
  !POSTGRES_PORT ||
  !POSTGRES_HOST
) {
  throw new Error('❌ Missing Postgres environment variables');
}

const pool = new Pool({
  host: 'localhost', // POSTGRES_HOST,
  port: Number(POSTGRES_PORT),
  user: POSTGRES_USER,
  password: POSTGRES_PASSWORD,
  database: POSTGRES_DB,
  // ssl: POSTGRES_HOST !== 'localhost' ? { rejectUnauthorized: false } : false,
});

console.log('✅ Pool opened via import.');
export const db = pool;