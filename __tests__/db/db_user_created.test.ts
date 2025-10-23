import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { db } from '../_util/dbPool'; // your utility file that exports the Pool
import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';

const myEnv = dotenv.config({ path: '.env' });
dotenvExpand.expand(myEnv);

const { ADMIN_EMAIL } = process.env;

describe('Database Tables user admin created', () => {
  beforeAll(() => {
    if (!ADMIN_EMAIL) {
      throw new Error('Missing ADMIN_EMAIL');
    }
  });
  afterAll(async () => {
    console.log('⏳ Closing database pool...');
    await db.end(); // Use the end() method on the imported Pool
    console.log('✅ Database pool closed.');
  });
  it('should have admin user in users table', async () => {
    const result = await db.query(
      'SELECT id, username, email, confirmed, blocked FROM users WHERE username = $1 LIMIT 1',
      ['admin'],
    );

    expect(result.rows.length).toBeGreaterThan(0);

    const adminUser = result.rows[0];
    console.log('✅ Admin user found');

    // Verify admin email
    expect(adminUser.email).toBe(ADMIN_EMAIL);

    console.log('✅ Admin user email verified');
  });
});
